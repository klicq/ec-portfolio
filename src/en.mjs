// Public settings are supplied at build time. Leave unknown details unset.
const origin = process.env.SITE_URL?.replace(/\/$/, '') || null
const email = process.env.STUDIO_EMAIL || null
if (
  origin &&
  (new URL(origin).origin !== origin ||
    !origin.startsWith('https://') ||
    /^(?:localhost|127\.|0\.|\[::1\])/.test(new URL(origin).hostname))
)
  throw Error('SITE_URL requires a public HTTPS origin without a path')
if (email && !/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(email)) throw Error('Invalid STUDIO_EMAIL')
export const studio = {
  name: 'ExtraCompass',
  wordmark: 'extracompass',
  locale: 'en',
  origin,
  email,
  title: 'Independent software studio',
  pitch: 'An independent software studio building custom systems for complex business operations.',
  disclosure:
    'Independent software showcases using synthetic records. Names inside the interfaces are working titles.',
  nav: ['Work', 'Expertise', 'Studio', 'Start a project'],
  areas: [
    [
      'Manufacturing & quality',
      'Trace a failed inspection to its source. Keep the production order, rejected quantity and corrective work together until an engineer verifies the fix.',
      'inspection',
    ],
    [
      'Field operations',
      'Schedule work around people, equipment and time on site. Turn the visit record into a report that the office can use immediately.',
      'dispatch',
    ],
    [
      'Inventory & procurement',
      'Keep purchasing, warehouse balances and sales commitments in step, including partial deliveries and stock held for other orders.',
      'receipt',
    ],
    [
      'Documents & automation',
      'Capture fields from incoming files, check the figures and give exceptions to a reviewer. We can also design AI-assisted intake when a fixed template falls short.',
      'documents',
    ],
    [
      'Custom ordering',
      'Preserve individual choices, quantities and delivery needs through a made-to-order enquiry.',
      'enquiry',
    ],
    [
      'Digital commerce',
      'Bring editorial discovery, product variants and delivery rules into one multilingual buying experience.',
      'interiors',
    ],
  ],
}
