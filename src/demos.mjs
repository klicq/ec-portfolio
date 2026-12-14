// Record a slug here only after its production HTTPS and app checks pass.
// Release the six links together. Case studies remain available throughout.
export const demoTargets = Object.freeze({
  'field-dispatch': 'https://field.extracompass.com/',
  'factory-control': 'https://manufacturing.extracompass.com/',
  'stock-ledger': 'https://inventory.extracompass.com/',
  'document-desk': 'https://documents.extracompass.com/',
  'makers-cart': 'https://commerce.extracompass.com/',
  'living-catalogue': 'https://marketplace.extracompass.com/',
})
// Verified on 14 December 2026. Future targets require a fresh release check.
const verified = new Set([
  'factory-control', 'field-dispatch', 'stock-ledger',
  'document-desk', 'makers-cart', 'living-catalogue',
])

export function demoUrl(slug, approved = verified) {
  if (!Object.hasOwn(demoTargets, slug)) throw Error('Missing demo host for ' + slug)
  return Object.keys(demoTargets).every(key => approved.has(key)) ? demoTargets[slug] : null
}
