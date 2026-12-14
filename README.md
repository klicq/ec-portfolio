# ExtraCompass

ExtraCompass serves businesses worldwide. The website has 120 public pages, ten for each of 12 languages, with a translated 404 page, local fonts and social images. The Cloudflare target uses `dist/` for static traffic. `worker.mjs` serves the existing `/api/enquiry` route and shares validation with `api/enquiry.js`.

## Local development

Use Node.js 22.23.4 and the committed `package-lock.json`. From this directory, run the following commands.

```sh
npm ci --include=dev
npm run build
npm run check
npm run test:worker
npx wrangler dev --local --port 8877
```

Open [the local Worker preview](http://127.0.0.1:8877/). Set `STUDIO_URL` to that origin without a trailing slash for the browser tests. The Worker sends real enquiries only on the HTTPS apex. Local and preview hosts reject delivery. The bundled Worker test uses a simulated Google Form with all requests intercepted. The browser suite also mocks delivery.

The original Node development server remains available with `npm run dev` on port 4173. Its form handler can submit real responses. Use the local Worker for safe rehearsals.

In another terminal run `npm run test:browser` against the preview. The default is installed Chrome. The flags below are environment variables.

| Setting | Use |
| --- | --- |
| `STUDIO_URL` | Override the local preview origin for tests |
| `ENGINES` | Select `chromium,firefox,webkit` after `npx playwright install firefox webkit` |
| `BROWSER_CHANNEL` | Set to `bundled` after `npx playwright install chromium` to use Playwright Chromium |
| `CAPTURE` | Set to `1` for full-page phone and desktop JPEGs under the ignored `review/` directory |

[Validation notes](QA.md) cover the recorded browsers, performance checks and remaining limits.

## Public configuration

`src/en.mjs` defines the canonical origin `https://extracompass.com`, the studio mailbox `team@extracompass.com`, general enquiries `contact@extracompass.com` and project enquiries `sales@extracompass.com`. Rebuild after changing these settings.

## Enquiry delivery

The contact page sends JSON to the same-site handler at `/api/enquiry`. It validates the request, reads the [public Google Form](https://docs.google.com/forms/d/e/1FAIpQLSf-bO_tAo9_1h1lCI1USEBFCzi9s1Mzw4gOCfxB2qo7TPtazQ/viewform) and posts the seven answers through its responder endpoint. Project type, preferred contact method and website language are plain text. The customer's name, optional company, message and selected contact details retain their original language.

Keep the form published with anonymous responses enabled. The field identifiers live in `src/google-form.mjs`. If you delete and recreate a question, update the matching ID and the mapping test. The public form read can retry once on a network failure, timeout, HTTP 408 or server error. The site rejects redirects and checks the IDs before sending. It never retries a save and requires a Google confirmation page before reporting success. If the result is uncertain, the website keeps the draft and offers the existing direct email link.

For an upstream failure, the Worker returns HTTP 424 and a fixed `X-Enquiry-Stage` response header. A `read-` code means the submission stopped before sending answers. A `save-` code or `confirm` means the result is uncertain. Check the response sheet before considering another submission. The header contains no customer data, upstream messages or redirect destinations.

The form owner can review entries in Responses and [enable new response notifications](https://support.google.com/docs/answer/139706?hl=en). This handler sends no email directly to Zoho. No SMTP credentials or Google account credentials are required by the site. Restrict access to the response data and any linked spreadsheet.

The form includes a hidden spam field and an in-memory limit of five attempts per minute per IP per running instance. Configure shared rate limiting on the host if needed across instances. The public Google Form itself accepts direct submissions outside these checks.

When the visitor changes languages, the same tab transfers the unsent draft through `sessionStorage`. The destination removes it on arrival and ignores drafts older than 30 seconds. If storage is blocked, copy the brief first.

## Language editions

English stays at the root. The other editions use the language prefixes `it`, `fr`, `de`, `pt`, `es`, `nl`, `zh`, `ja`, `ru`, `fil` and `sv`. Studio has its own localized route at `/studio/`. The language menu opens the translated page at the top while preserving catalogue filters, project selection, active slide and workflow step.

- `src/editions.mjs` associates the language names, paths and Open Graph locales with each translation. `src/locales/<code>.mjs` holds page copy, metadata, controls and live feedback.
- `src/catalogue.mjs` contains the English project content. The other editions use `src/locales/<code>-projects.mjs` keyed by layout and screenshot ID. Each screen stores its title, alternative text and explanation. Original software captures retain their source language.
- `npm run check` verifies the shared content structure, translated screen descriptions, asset references, alternate links, page metadata and Google Forms mapping using local fixtures. All 120 pages have self-canonicals and reciprocal language alternates in the HTML and sitemap, with English as `x-default`.

## Maintaining the work

- `src/en.mjs` contains the studio identity, public configuration, service copy and English locale. `public/icon.svg` is the mark. `src/wordmark.svg` provides the outlined lettering for social images. DM Sans and Instrument Serif are served locally with their licences.
- `src/catalogue.mjs` links internal repository names to descriptive public titles and stable URL slugs. `src/demos.mjs` maps the six slugs to production targets. All six links were verified on 14 December 2026. Keep the verification list in sync with production checks whenever a target changes. Live demos open in a new tab from the home carousel, Work preview and case-study header. All six links switch on together. Local case studies and their sample interactions remain available throughout.
- Match each `cover` and `steps` entry to a screen ID, alt text and an accurate explanation. Lens rectangles use an 800px-wide coordinate system. Detail zoom origins are in `src/project.mjs`. The six small exercises have markup in `src/experiments.mjs` and local logic in `src/project.client.mjs`. They do not call the applications.
- The 33 browser views came from isolated local runs of the six applications in Chrome at 1440 × 960 and 1.3 device scale. Development indicators were hidden. The Modena purchase sequence records receipt of 12 of 36 units. Some walkthroughs show related features across different records. Recapture the UI after a product rename so the visible brand matches the public project label.
- Store replacements under `public/screens/` as `id.webp` (1872 × 1248), `id-sm.webp` (800px wide) and `id-thumb.webp` (180px wide). The generated architectural, industrial and interior settings in `public/art/` are separate editorial artwork. All interface details are taken from the screen collection.

## Hosting and pre-launch checks

1. Confirm the domain, mailbox, publishing rights for the UI names and embedded imagery, and applicable business and privacy disclosures. Review the illustrative furniture photography in particular.
2. Confirm the six approved domains, the three mailbox spellings and the Google Form mapping. Keep the existing Zoho DNS records intact.
3. Select the repository root, Node 22.23.4 and the locked npm dependencies. Run `npm ci --include=dev && npm run build` once, with automatic dependency installation disabled if the build environment would duplicate it. The configured Worker is `ec-portfolio`. The API and static assets ship together. The flag `fetch_redirect_error` preserves the existing Google request policy.
4. After approval and production release, check HTTPS, direct URLs, 404 pages, sitemap, language switching, social cards and demo links. Verify the www redirect preserves path and query. Check the live form with one separately authorised synthetic submission. Keep `review/`, `.audit/` and environment files private.

## Hostname routing

The main Worker serves `extracompass.com`. Static requests use Cloudflare assets. Only `/api/enquiry` takes priority over assets.

The small `ec-portfolio-www` Worker in `worker/www/` handles only `www.extracompass.com`. Both custom domains are managed separately in Cloudflare. There is no wildcard. Keep all six showcase hostnames and mail records unchanged.

For an approved redirect release, test first with `npx wrangler deploy --config worker/www/wrangler.jsonc --var REDIRECT_STATUS:302`. Verify both HTTP and HTTPS including a nested path and a query string. After verification, deploy the same config without the override to return 301. The redirect uses no storage and shares the account's free dynamic request allowance with enquiries.
