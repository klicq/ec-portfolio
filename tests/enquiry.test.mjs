import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createEnquiryHandler } from '../api/enquiry.js'
import { submitEnquiry } from '../src/google-form.mjs'
import { createWorker } from '../worker.mjs'
import { editions } from '../src/editions.mjs'

const input = {
  name: 'Renée', company: 'Example', method: 'email', contact: 'renee@example.test',
  locale: 'fr', message: 'Une visite demain ?\nMerci.', topic: 'dispatch',
}

async function fixture(t, deliver) {
  const server = createServer(createEnquiryHandler(deliver))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port + '/api/enquiry'
  return async (body, options = {}) => {
    const res = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body), ...options,
    })
    assert.deepEqual(await res.json(), { sent: res.status === 200 })
    return res.status
  }
}

const form = 'https://docs.google.com/forms/d/e/1FAIpQLSf-bO_tAo9_1h1lCI1USEBFCzi9s1Mzw4gOCfxB2qo7TPtazQ'
const questions = [249319124, 1896739072, 608789594, 1923420851, 1764532535, 1108029992, 728318788]
const page = '<form action="' + form + '/formResponse?hl=en">' +
  questions.map((id) => '<div data-params="[[' + id + ',null]]"></div>').join('') +
  '<input type="hidden" name="fbzx" value="-12501"></form>'

async function simulate(request) {
  const worker = createWorker(data => submitEnquiry(data, request))
  return worker.fetch(new Request('https://extracompass.com/api/enquiry', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  }))
}

test('A temporary read failure retries once and never duplicates the save', async () => {
  for (const first of ['network', 408, 503]) {
    const calls = []
    const r = await simulate(async (url, options) => {
      calls.push(options.method || 'GET')
      assert.equal(options.redirect, 'manual')
      if (calls.length === 1) {
        if (first === 'network') throw new TypeError('disconnected')
        return new Response(null, { status: first })
      }
      if (calls.length === 2) return new Response(page)
      assert.equal(url, form + '/formResponse?hl=en')
      return new Response('Your response has been recorded.')
    })
    assert.deepEqual(calls, ['GET', 'GET', 'POST'])
    assert.equal(r.status, 200)
    assert.equal(r.headers.get('X-Enquiry-Stage'), null)
  }
})

test('Read failures stop before sending data, with bounded retries and fixed diagnostics', async () => {
  for (const [status, location, count, code] of [
    [403, '', 1, 'read-http-403'], [429, '', 1, 'read-http-429'], [500, '', 2, 'read-http-500'],
    [302, 'https://accounts.google.com/signin', 1, 'read-signin'],
    [302, 'https://consent.google.com/', 1, 'read-consent'],
    [302, 'https://www.google.com/sorry/index?private=value', 1, 'read-challenge'],
    [307, 'https://other.example.test/?private=value', 1, 'read-redirect'],
  ]) {
    const calls = []
    const r = await simulate(async (url, options) => {
      calls.push([url, options.method, options.body])
      return new Response(null, { status, headers: { Location: location } })
    })
    assert.deepEqual(calls, Array(count).fill([form + '/viewform?hl=en', undefined, undefined]))
    assert.equal(r.status, 424)
    assert.equal(r.headers.get('X-Enquiry-Stage'), code)
    assert.deepEqual(await r.json(), { sent: false })
  }
})

test('Uncertain saves never retry or expose upstream details', async () => {
  for (const [problem, code] of [
    ['network', 'save-network'], [503, 'save-http-503'], [307, 'save-redirect'], [200, 'confirm'],
  ]) {
    const calls = []
    const r = await simulate(async (url, options) => {
      calls.push(options.method || 'GET')
      if (!options.method) return new Response(page)
      if (problem === 'network') throw new TypeError(input.contact)
      return new Response(input.message, { status: problem, headers: { Location: 'https://example.test/secret' } })
    })
    assert.deepEqual(calls, ['GET', 'POST'])
    assert.equal(r.status, 424)
    assert.equal(r.headers.get('X-Enquiry-Stage'), code)
    assert.deepEqual(await r.json(), { sent: false })
  }
})

test('A read timeout allows one more read, a save timeout never resends', async (t) => {
  t.mock.method(AbortSignal, 'timeout', () => AbortSignal.abort())
  for (const stage of ['read', 'save']) {
    const calls = []
    const r = await simulate(async (url, options) => {
      calls.push(options.method || 'GET')
      if (stage === 'save' && !options.method) return new Response(page)
      options.signal.throwIfAborted()
    })
    assert.deepEqual(calls, stage === 'read' ? ['GET', 'GET'] : ['GET', 'POST'])
    assert.equal(r.status, 424)
    assert.equal(r.headers.get('X-Enquiry-Stage'), stage + '-timeout')
  }
})

test('Each enquiry maps to seven plain text fields and a single Google submission', async (t) => {
  const responses = []
  const post = await fixture(t, (record) => submitEnquiry(record, async (url, init) => {
    if (!init.method) {
      assert.equal(url, form + '/viewform?hl=en')
      return new Response(page)
    }
    assert.equal(url, form + '/formResponse?hl=en')
    assert.equal(init.method, 'POST')
    const body = new URLSearchParams(init.body.toString())
    assert.equal(body.get('fbzx'), '-12501')
    assert.equal(body.get('partialResponse'), '[null,null,"-12501"]')
    assert.equal(body.get('pageHistory'), '0')
    assert.equal([...body.keys()].filter(k => k.startsWith('entry.')).length, 7)
    responses.push(questions.map((id) => body.get('entry.' + id)))
    return new Response('<div>Your response has been recorded.</div>')
  }))
  const message = 'R&D + pièces\n中文 日本語 #42'
  assert.equal(await post({ ...input, message, topic: 'dispatch', to: 'ignored@example.test' }), 200)
  assert.deepEqual(responses[0], [
    'Renée', 'Example', 'Field operations', message, 'Email', 'renee@example.test', 'French',
  ])
  for (const [method, label] of [['phone', 'Phone'], ['whatsapp', 'WhatsApp']]) {
    const contact = '+1 202 555 0100'
    assert.equal(await post({ ...input, locale: 'zh', company: '', method, contact }), 200)
    assert.deepEqual(responses.at(-1), [
      'Renée', '', 'Field operations', input.message, label, contact, 'Simplified Chinese',
    ])
  }
  assert.equal(responses.length, 3)
})

test('Every website language gets its own readable label', async (t) => {
  const labels = new Set()
  for (const { code } of editions) {
    const post = await fixture(t, async ({ language }) => {
      labels.add(language)
      return language.length > 2
    })
    assert.equal(await post({ ...input, locale: code }), 200)
  }
  assert.equal(labels.size, editions.length)
})

test('Changed fields, sign-in and error pages never count as saved responses', async (t) => {
  for (const [first, second, expectedCalls] of [
    [page.replace('249319124', '999'), 'unused', 1],
    ['Sign in', 'unused', 1],
    [page, 'Something went wrong', 2],
    [page, page + 'Your response has been recorded', 2],
  ]) {
    let calls = 0
    const post = await fixture(t, (data) => submitEnquiry(data, async () =>
      new Response(++calls === 1 ? first : second)))
    assert.equal(await post(input), 503)
    assert.equal(calls, expectedCalls)
  }
})

test('Invalid input and spam never reach Google Forms', async (t) => {
  let calls = 0
  const post = await fixture(t, async () => { calls++; return true })
  for (const data of [
    { contact: 'bad@example.test\nBcc: invalid' }, { method: 'phone', contact: '123' },
    { website: 'spam' }, { topic: 'other' }, { message: ' ' },
  ]) assert.equal(await post({ ...input, ...data }), 400)
  assert.equal(await post(input), 429)
  assert.equal(calls, 0)
})

test('Protocol and input limits reject invalid submissions', async (t) => {
  const post = await fixture(t, async () => true)
  assert.equal(await post(undefined, { method: 'GET' }), 405)
  assert.equal(await post(input, { headers: { 'Content-Type': 'text/plain' } }), 415)
  assert.equal(await post(input, { headers: { 'Content-Type': 'application/json', Origin: 'https://other.test' } }), 403)
  assert.equal(await post({ ...input, message: 'x'.repeat(2001) }), 400)
  assert.equal(await post({ ...input, message: 'x'.repeat(17000) }), 413)
  assert.equal(await post({ ...input, name: '' }), 400)
  assert.equal(await post({ ...input, method: 'other' }), 400)
})

test('Unavailable or rejected submissions never return success', async (t) => {
  const missing = await fixture(t, async () => false)
  const rejected = await fixture(t, async () => { throw Error('Private form diagnostic') })
  assert.equal(await missing(input), 503)
  assert.equal(await rejected(input), 502)
})
