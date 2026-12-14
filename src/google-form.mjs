// Google generates a new entry ID if a question is deleted and recreated.
const form = 'https://docs.google.com/forms/d/e/1FAIpQLSf-bO_tAo9_1h1lCI1USEBFCzi9s1Mzw4gOCfxB2qo7TPtazQ'
const action = form + '/formResponse'
const entries = {
  name: '249319124',
  company: '1896739072',
  topic: '608789594',
  message: '1923420851',
  method: '1764532535',
  contact: '1108029992',
  language: '728318788',
}

const headers = {
  Accept: 'text/html',
  'Accept-Language': 'en',
  'User-Agent': 'ExtraCompass/1.0 (+https://extracompass.com/contact/)',
}

// Only a fixed diagnostic code can reach the website. Never include answers,
// Google response bodies, session fields, error messages or redirect URLs.
export class FormFailure extends Error {
  constructor(stage, status = 503) {
    super('Enquiry delivery could not be confirmed')
    this.stage = stage
    this.status = status
  }
}

function redirectKind(response) {
  try {
    const { hostname, pathname } = new URL(response.headers.get('location'), form)
    if (hostname === 'accounts.google.com') return 'signin'
    if (hostname === 'consent.google.com') return 'consent'
    if (hostname.endsWith('.google.com') && pathname.startsWith('/sorry/')) return 'challenge'
  } catch { /* Unrecognized location. Do not follow it. */ }
  return 'redirect'
}

async function fetchPage(request, url, options, stage) {
  try {
    // Inspect redirects without following them or forwarding the request body.
    const response = await request(url, { ...options, redirect: 'manual' })
    if (!response.ok) {
      await response.body?.cancel().catch(() => {})
      if (response.status >= 300 && response.status < 400) {
        throw new FormFailure(stage + '-' + redirectKind(response), 502)
      }
      throw new FormFailure(stage + '-http-' + response.status)
    }
    return await response.text()
  } catch (error) {
    if (error instanceof FormFailure) throw error
    throw new FormFailure(stage + (options.signal.aborted ? '-timeout' : '-network'), 502)
  }
}

async function readForm(request) {
  // Only transient reads are safe to repeat. Stop on redirects, rate limits,
  // access restrictions and changed forms. Both reads target the same form.
  const url = form + '/viewform?hl=en'
  const read = () => fetchPage(request, url, { headers, signal: AbortSignal.timeout(5000) }, 'read')
  try {
    return await read()
  } catch (error) {
    if (!/^read-(network|timeout|http-408|http-5\d\d)$/.test(error.stage)) throw error
    return read()
  }
}

export async function submitEnquiry(enquiry, request = fetch) {
  // Read the public form only on submit. Check the mapping before sending
  // any personal data, since Google also accepts an empty response here.
  const html = await readForm(request)
  if (!html.includes('action="' + action)) throw new FormFailure('read-form')
  const body = new URLSearchParams()
  for (const [key, id] of Object.entries(entries)) {
    if (!html.includes('[[' + id + ',') || typeof enquiry[key] !== 'string') throw new FormFailure('read-fields')
    body.set('entry.' + id, enquiry[key])
  }
  const token = html.match(/name="fbzx" value="(-?\d+)"/)?.[1]
  if (!token) throw new FormFailure('read-session')
  body.set('fvv', '1')
  body.set('partialResponse', JSON.stringify([null, null, token]))
  body.set('pageHistory', '0')
  body.set('fbzx', token)
  body.set('submissionTimestamp', String(Date.now()))

  // Never retry a POST automatically. A timeout can follow a successful save.
  const confirmation = await fetchPage(request, action + '?hl=en', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: body.toString(),
    signal: AbortSignal.timeout(10000),
  }, 'save')
  if (confirmation.includes('action="' + action) ||
      !(confirmation.includes('Your response has been recorded') ||
        confirmation.includes(form + '/viewform?usp=form_confirm'))) throw new FormFailure('confirm')
  return true
}
