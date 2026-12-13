# ExtraCompass production review

13 December 2026 · Local Windows preview of the static `dist/` build · Node 22.17.1 · npm 10.9.2

## Browser validation

| Playwright browser | Widths | Public routes | Result |
| --- | --- | --- | --- |
| Chrome 158.0.8127.108 (Chromium) | 6 | 36 | Passed |
| Firefox 162.0 | 6 | 36 | Passed |
| WebKit 27.2 | 6 | 36 | Passed |

The 648 layout checks covered 360 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 and 1920 × 1080. Direct loads, reloads at 1024px, back and forward navigation, mobile navigation, catalogue filters and URL state, 27 workflow steps, close-ups, zoom, six interactive examples and resets passed. The run recorded no unexpected HTTP failures or console errors. Unknown and wrongly capitalised paths returned the custom 404. The preview preserved query parameters on trailing-slash redirects.

- Keyboard activation, Escape, focus return and reduced motion were exercised. Motion-enabled navigation was checked separately. The Windows WebKit runner skips links by default with Tab, so the skip link was explicitly focused and activated there. These are desktop engines with simulated viewports. Physical iOS devices and assistive technologies have not been tested.
- Axe reported no violations for the selected WCAG A and AA tags on the initial states of all 36 pages at 390px and 1440px in Chrome. This is an automated check, not a conformance certification.
- The copy action or its selection fallback worked. The downloaded file matched the brief in Chrome. A separate test build verified the email draft, absolute metadata, robots and sitemap using reserved example values. No message was sent. The final build leaves the public origin and mailbox unset. No public application URLs were available.
- Clean installation, build and four static test groups passed. Exact-case checks covered links, fragments, screen sets, close-ups, social card dimensions and browser files. The six application repositories are independent of the build.

## Language coverage

English, Italian, French and German were tested across the nine routes per language. The checks switched languages during a carousel selection, catalogue filtering, an active workflow and a typed enquiry. The draft text remained unchanged and the one-time storage entry was removed on arrival. All six translated examples were exercised in each additional language. A separate Chrome check verified the shared static 404 fallback for all three localized paths.

The first WebKit interaction run stopped at a tab-order assertion because the new language control now precedes the dashboard controls. The updated test verifies both controls in order and passed on rerun. Four long headings were adjusted after a word-wrapping review. A clean install reproduced all 192 output files. With a test HTTPS origin, the XML sitemap contained 36 URLs and 180 alternate entries. Without a public origin the build omits the absolute SEO links and sitemap, while all language navigation links remain usable.

## Lighthouse

One local navigation per reported configuration using Lighthouse 12.8.2 and headless Chrome. The preview serves compressed text on loopback. The mobile preset simulates 412 × 823, 150 ms round trip, 1.64 Mbps and 4× CPU slowdown. Desktop simulates 1350 × 940, 40 ms round trip, 10.24 Mbps and 1× CPU.

The four English results are from the original production review before language support. The French result is from the multilingual build.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | Mobile | 95 | 100 | 100 | 100 | 2.04 s | 0 | 240 ms |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 0.69 s | 0 | 0 ms |
| Factory Control | Mobile | 100 | 100 | 100 | 100 | 1.81 s | 0 | 0 ms |
| Factory Control | Desktop | 100 | 100 | 100 | 100 | 0.65 s | 0 | 0 ms |
| French homepage | Mobile | 99 | 100 | 100 | 100 | 2.03 s | 0 | 0 ms |

The first French mobile run scored 77 for performance and 92 for SEO. Lighthouse flagged relative alternate URLs. Search metadata links now use the configured HTTPS origin. Blocking time varied from 1,060 ms in the first run to zero in the follow-up. The initial run included a long task of unknown origin, so the performance difference cannot be attributed to the metadata change.

An earlier mobile homepage run measured 2.71 s LCP with the wide artwork. The portrait source cut the image transfer by about 96 KB. The affected route was checked again at all six widths in all three engines. The original English phone run included an unattributed long task. Total blocking time (TBT) is a lab signal. Real-user interaction to next paint (INP) and field Core Web Vitals remain unmeasured. Public hosting, caches and real devices will change these results.

## Visual review

Rendered reference studies covered Basement, Cuberto, Instrument, Linear, Raycast, Resend, Framer, Apple’s MacBook Pro page and Stripe. Lusion stayed on its loading screen across two attempts. Reference captures remain outside the public repository.

The homepage and Factory Control were reviewed in Chrome before expanding to the other five projects. Refinements included phone controls, title spacing, background contrast, responsive art and entrance transitions. Full-size tables still benefit from the zoom viewer on phones.

The local `review/` directory contains the 72 full-page captures, named by route and width, and the final Lighthouse reports. These are excluded from deployment and can be regenerated independently of the production site.