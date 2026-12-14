import test from 'node:test'
import assert from 'node:assert/strict'
import redirect from '../worker/www/redirect.mjs'

test('WWW redirects HTTP and HTTPS to the fixed origin with path and query intact', () => {
  for (const protocol of ['http', 'https']) {
    for (const suffix of ['/', '/fr/work/document-desk/?a=1&a=2&ref=test%2Fcase', '//other.test/?x=1+2']) {
      for (const status of [302, 301]) {
        const request = new Request(protocol + '://www.extracompass.com' + suffix)
        const response = redirect.fetch(request, { REDIRECT_STATUS: String(status) })
        assert.equal(response.status, status)
        assert.equal(response.headers.get('Location'), 'https://extracompass.com' + suffix)
        if (status === 302) assert.equal(response.headers.get('Cache-Control'), 'no-store')
      }
    }
  }
})

test('WWW Worker never redirects the main domain, demos or unknown hosts', () => {
  for (const host of ['extracompass.com', 'field.extracompass.com', 'www.extracompass.com.example.test']) {
    const response = redirect.fetch(new Request('https://' + host + '/'), { REDIRECT_STATUS: '301' })
    assert.equal(response.status, 404)
    assert.equal(response.headers.has('Location'), false)
  }
})
