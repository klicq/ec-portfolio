import { FormFailure, submitEnquiry } from '../src/google-form.mjs'
import { salesTopics } from '../src/topics.mjs'

const methods = new Map([['email', 'Email'], ['phone', 'Phone'], ['whatsapp', 'WhatsApp']])
const locales = new Set(['en', 'it', 'fr', 'de', 'pt', 'es', 'nl', 'zh', 'ja', 'ru', 'fil', 'sv'])
const languageNames = new Intl.DisplayNames(['en'], { type: 'language' })
export const enquiryLimit = 16 * 1024
const controls = /[\x00-\x1f\x7f\u2028\u2029]/u
const email = /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i

function line(value, max) {
  return typeof value === 'string' && value.length <= max && !controls.test(value) && value.trim()
}

function compose(input) {
  if (!input || typeof input !== 'object' || input.website) return
  const name = line(input.name, 100)
  const company = line(input.company ?? '', 120)
  const message = typeof input.message === 'string' && input.message.trim()
  const contact = line(input.contact, 254)
  const topic = salesTopics.get(input.topic)
  const method = methods.get(input.method)
  if (!name || company === false || !message || message.length > 2000 || !topic || !method || !contact) return
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message)) return
  if (input.method === 'email') {
    if (!email.test(contact) || contact.split('@')[0].length > 64) return
  } else if (contact.length > 32 || !/^\+?[0-9 ().-]+$/.test(contact) ||
    !/^\d{7,15}$/.test(contact.replace(/\D/g, ''))) return
  if (!locales.has(input.locale)) return
  const language = languageNames.of(input.locale === 'zh' ? 'zh-Hans' : input.locale)
  return { name, company, topic, message, method, contact, language }
}

// Accept Vercel's parsed JSON and the local Node server's bounded request stream.
async function readInput(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) return JSON.parse(String(req.body))
    return req.body
  }
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > enquiryLimit) throw Error('Too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export function createEnquiryService(deliver = submitEnquiry) {
  // A short per-instance burst limit. No enquiry contents are stored here.
  const attempts = new Map()
  return async function submit({ method, headers, ip, read, canDeliver = true, onFailure }) {
    if (method !== 'POST') return 405
    if (!/^application\/json(?:;|$)/i.test(headers['content-type'] || '')) return 415
    if (Number(headers['content-length']) > enquiryLimit) return 413
    if (headers['sec-fetch-site'] && headers['sec-fetch-site'] !== 'same-origin') return 403
    if (headers.origin) {
      let origin
      try { origin = new URL(headers.origin) } catch { return 403 }
      if (origin.host !== headers.host || !['http:', 'https:'].includes(origin.protocol)) return 403
    }
    const now = Date.now()
    for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key)
    const entry = attempts.get(ip) || { count: 0, until: now + 60_000 }
    if (++entry.count > 5 || attempts.size >= 5000) return 429
    attempts.set(ip, entry)
    let enquiryData
    try {
      enquiryData = compose(await read())
    } catch (error) {
      return error instanceof RangeError ? 413 : 400
    }
    if (!enquiryData) return 400
    if (!canDeliver) return 503
    try {
      return await deliver(enquiryData) ? 200 : 503
    } catch (error) {
      if (error instanceof FormFailure) {
        onFailure?.(error.stage)
        return error.status
      }
      return 502
    }
  }
}

// Keep the existing Node and Vercel entry points on the same validation and delivery path.
export function createEnquiryHandler(deliver = submitEnquiry) {
  const submit = createEnquiryService(deliver)
  return async function enquiry(req, res) {
    const status = await submit({
      method: req.method,
      headers: req.headers,
      ip: (process.env.VERCEL && req.headers['x-real-ip']) || req.socket?.remoteAddress || 'unknown',
      read: () => readInput(req),
    })
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(status === 405 ? { Allow: 'POST' } : {}),
    })
    res.end(JSON.stringify({ sent: status === 200 }))
  }
}

export default createEnquiryHandler()
