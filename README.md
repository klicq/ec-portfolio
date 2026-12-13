# ExtraCompass

A static English website for an independent software studio. The build creates nine browser-ready routes, a custom 404 page, font files, social images and screenshot close-ups. Production requires only the contents of `dist/`. There is no application server, database, tracking script or sibling repository dependency.

## Local development

Use Node.js 22 or newer and the committed `package-lock.json`. From this directory, run the following commands.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Open [the preview](http://127.0.0.1:4173/). For development, `npm run dev` rebuilds after changes under `src/` and `public/`. Refresh the browser after rebuilding. Use `PORT` to change the listening port.

In another terminal run `npm run test:browser` against the preview. The default is installed Chrome. The flags below are environment variables.

| Setting | Use |
| --- | --- |
| `STUDIO_URL` | Override the local preview origin for tests |
| `ENGINES` | Select `chromium,firefox,webkit` after `npx playwright install firefox webkit` |
| `BROWSER_CHANNEL` | Set to `bundled` after `npx playwright install chromium` to use Playwright Chromium |
| `CAPTURE` | Set to `1` for full-page phone and desktop JPEGs under the ignored `review/` directory |

[Validation notes](QA.md) cover the recorded browsers, performance checks and remaining limits.

## Public configuration

Set these build-time variables in the shell or hosting project. Neither is required for a local build. Both are public values in the output. Rebuild after changes.

| Variable | Behaviour |
| --- | --- |
| `SITE_URL` | The approved HTTPS origin without a path. Enables canonicals, absolute sharing URLs and `sitemap.xml`, which is referenced in `robots.txt`. With no origin, social image paths remain relative. |
| `STUDIO_EMAIL` | The confirmed enquiry address. Enables a visible email link and an email draft. The visitor reviews and sends in their own mail app. Until configured, visitors can copy or save a brief and reply to a proposal. |

The contact page collects no contact identifiers, makes no submission request and writes no browser storage. Its text stays in the page until the visitor copies, downloads or opens an email draft. Hosting logs, the receiving mailbox and future analytics require separate privacy review.

## Maintaining the work

- `src/en.mjs` contains the studio identity, public configuration, service copy and English locale. `public/icon.svg` is the mark. `src/wordmark.svg` provides the outlined lettering for social images. DM Sans and Instrument Serif are served locally with their licences.
- `src/catalogue.mjs` links internal repository names to descriptive public titles and stable URL slugs. Set `demo` on a project only after verifying its public HTTPS address and reviewing its data. Leaving it `null` omits the link. The independent showcases have synthetic records. No clients, outcomes or integrations are implied.
- Match each `cover` and `steps` entry to a screen ID, alt text and an accurate explanation. Lens rectangles use an 800px-wide coordinate system. Detail zoom origins are in `src/project.mjs`. The six small exercises have markup in `src/experiments.mjs` and local logic in `src/project.client.mjs`. They do not call the applications.
- The 33 browser views came from isolated local runs of the six applications in Chrome at 1440 × 960 and 1.3 device scale. Development indicators were hidden. The Modena purchase sequence records receipt of 12 of 36 units. Some walkthroughs show related features across different records. Keep the working titles visible in the captures distinct from public project names.
- Store replacements under `public/screens/` as `id.webp` (1872 × 1248), `id-sm.webp` (800px wide) and `id-thumb.webp` (180px wide). The generated architectural, industrial and interior settings in `public/art/` are separate editorial artwork. All interface details are taken from the screen collection.
- For Italian, French and Portuguese, keep the same project IDs, separate the copy in page templates and browser controls into locale dictionaries, translate the alt text and build locale-prefixed routes with corresponding canonicals and language links. Only English is active.

## Hosting and pre-launch checks

1. Confirm the domain, mailbox, publishing rights for the UI names and embedded imagery, and applicable business and privacy disclosures. Review the illustrative furniture photography in particular.
2. Configure the two public variables and check every optional live demo. Verify the receiving mailbox with an authorised test before launch.
3. Use this directory as the Vercel project root. `vercel.json` sets the clean installation, production build, trailing slashes and `dist` output. On another static host, publish only `dist/` at the origin root, serve directory indexes and JavaScript MIME types for `.mjs`, and serve `404.html` with status 404. Avoid a catch-all rewrite to the homepage.
4. After authorisation, check HTTPS, the sitemap, social previews, direct project URLs, phone layouts and email drafting on the chosen host. Recheck performance there. Keep `review/` and `.audit/` private.
