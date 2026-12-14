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

export async function submitEnquiry(enquiry, request = fetch) {
  const options = {
    redirect: 'error',
    signal: AbortSignal.timeout(16000),
    headers: { 'Accept-Language': 'en' },
  }
  // Read the public form only on submit. Check the mapping before sending
  // any personal data, since Google also accepts an empty response here.
  const page = await request(form + '/viewform?hl=en', options)
  if (!page.ok) return false
  const html = await page.text()
  if (!html.includes('action="' + action)) return false
  const body = new URLSearchParams()
  for (const [key, id] of Object.entries(entries)) {
    if (!html.includes('[[' + id + ',') || typeof enquiry[key] !== 'string') return false
    body.set('entry.' + id, enquiry[key])
  }
  const token = html.match(/name="fbzx" value="(-?\d+)"/)?.[1]
  if (!token) return false
  body.set('fvv', '1')
  body.set('partialResponse', JSON.stringify([null, null, token]))
  body.set('pageHistory', '0')
  body.set('fbzx', token)
  body.set('submissionTimestamp', String(Date.now()))

  // Never retry a POST automatically. A timeout can follow a successful save.
  const result = await request(action + '?hl=en', { ...options, method: 'POST', body })
  if (!result.ok) return false
  const confirmation = await result.text()
  return !confirmation.includes('action="' + action) &&
    (confirmation.includes('Your response has been recorded') ||
      confirmation.includes(form + '/viewform?usp=form_confirm'))
}
