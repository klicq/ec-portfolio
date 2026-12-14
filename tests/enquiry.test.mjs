import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createEnquiryHandler } from '../api/enquiry.js'
import { submitEnquiry } from '../src/google-form.mjs'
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
