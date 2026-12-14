import { createEnquiryService, enquiryLimit } from './api/enquiry.js'
import { submitEnquiry } from './src/google-form.mjs'

async function readJSON(request) {
  if (!request.body) throw Error('Empty body')
  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let text = ''
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > enquiryLimit) {
        await reader.cancel()
        throw new RangeError('Request too large')
      }
      text += decoder.decode(value, { stream: true })
    }
    return JSON.parse(text + decoder.decode())
  } finally {
    reader.releaseLock()
  }
}

// Static assets are served directly. Only the existing form path needs application code.
export function createWorker(deliver = submitEnquiry) {
  const submit = createEnquiryService(deliver)
  return {
    async fetch(request, env) {
      const url = new URL(request.url)
      if (url.pathname !== '/api/enquiry') return env.ASSETS.fetch(request)
      const headers = Object.fromEntries(request.headers)
      headers.host = url.host
      const status = await submit({
        method: request.method,
        headers,
        ip: request.headers.get('CF-Connecting-IP') || 'unknown',
        read: () => readJSON(request),
        // Keep development and preview requests out of the owner's response sheet.
        canDeliver: url.origin === 'https://extracompass.com',
      })
      return Response.json({ sent: status === 200 }, {
        status,
        headers: {
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          ...(status === 405 ? { Allow: 'POST' } : {}),
        },
      })
    },
  }
}

export default createWorker()
