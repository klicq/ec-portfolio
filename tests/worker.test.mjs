import test from 'node:test'
import assert from 'node:assert/strict'
import { createWorker } from '../worker.mjs'

const url = 'https://extracompass.com/api/enquiry'
const input = {
  name: 'Alex Example', company: 'Example', method: 'email',
  contact: 'alex@example.test', locale: 'fr', message: 'Déploiement 日本語',
  topic: 'dispatch',
}

function post(body = input, headers = {}, endpoint = url) {
  return new Request(endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('Worker keeps form delivery at the current URL with one call and an explicit acknowledgement', async () => {
  const records = []
  const worker = createWorker(async (record) => { records.push(record); return true })
  const res = await worker.fetch(post(input, { Origin: 'https://extracompass.com' }))
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.deepEqual(await res.json(), { sent: true })
  assert.equal(records.length, 1)
  assert.equal(records[0].language, 'French')
  assert.equal(records[0].message, input.message)
  assert.equal(records[0].contact, input.contact)
  assert.equal(Object.keys(records[0]).length, 7)
})

test('Unexpected requests, preview hosts and excessive bodies never submit', async () => {
  let sent = 0
  const worker = createWorker(async () => { sent++; return true })
  for (const [req, status] of [
    [new Request(url), 405],
    [post(input, { Origin: 'https://other.test' }), 403],
    [post(input, { 'Content-Type': 'text/plain' }), 415],
    [post('あ'.repeat(6000)), 413],
    [post('{'), 400],
    [post({ ...input, website: 'spam' }), 400],
    [post(input, {}, 'https://preview.example.test/api/enquiry'), 503],
    [post(input, {}, 'http://127.0.0.1:8877/api/enquiry'), 503],
  ]) {
    const response = await worker.fetch(req)
    assert.equal(response.status, status)
    assert.deepEqual(await response.json(), { sent: false })
  }
  assert.equal(sent, 0)
})

test('Worker burst limit is isolated by the Cloudflare client address', async () => {
  let sent = 0
  const worker = createWorker(async () => { sent++; return false })
  for (let i = 0; i < 6; i++) {
    const res = await worker.fetch(post(input, { 'CF-Connecting-IP': '192.0.2.1', 'X-Real-IP': '192.0.2.' + i }))
    assert.equal(res.status, i < 5 ? 503 : 429)
  }
  const next = await worker.fetch(post(input, { 'CF-Connecting-IP': '192.0.2.2' }))
  assert.equal(next.status, 503)
  assert.equal(sent, 6)
})

test('Case studies, deep links and localized errors stay with static assets', async () => {
  const worker = createWorker(async () => assert.fail('Unexpected submission'))
  const request = new Request('https://extracompass.com/it/work/')
  const response = await worker.fetch(request, {
    ASSETS: { fetch(req) { assert.equal(req, request); return new Response('work') } },
  })
  assert.equal(await response.text(), 'work')
})
