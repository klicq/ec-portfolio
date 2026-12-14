import { writeFile, mkdir, cp, rm, lstat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { studio } from './src/en.mjs'
import { projects } from './src/catalogue.mjs'
import { home, studioPage } from './src/home.mjs'
import { project } from './src/project.mjs'
import { work } from './src/work.mjs'
import { contact, missing } from './src/contact.mjs'
import { editions, alternates } from './src/editions.mjs'
import { page } from './src/ui.mjs'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const routes = []
const output = 'dist'
const old = await lstat(output).catch((e) => {
  if (e.code !== 'ENOENT') throw e
})
if (old && !old.isDirectory()) throw Error('Expected dist to be a local build directory')
if (old) await rm(output, { recursive: true })
await mkdir('dist/focus', { recursive: true })
for (const filename of ['screens', 'art', 'icon.svg', '_headers', '_redirects'])
  await cp('public/' + filename, 'dist/' + filename, { recursive: true })
// Preserve the courtyard vanishing point while dropping the edges that phones crop away.
await sharp('public/art/inspection.webp')
  .extract({ left: 271, top: 0, width: 940, height: 992 })
  .webp({ quality: 82 })
  .toFile('dist/art/inspection-portrait.webp')
for (const file of [
  'site.css',
  'interactions.mjs',
  'work.css',
  'contact.css',
  'work.client.mjs',
  'contact.client.mjs',
  'home.css',
  'home.client.mjs',
  'project.css',
  'products.css',
  'project.client.mjs',
])
  await cp('src/' + file, 'dist/' + file.replace('.client', ''))
for (const [family, filename, alias] of [
  ['@fontsource-variable/dm-sans', 'dm-sans-latin-wght-normal', 'sans'],
  ['@fontsource/instrument-serif', 'instrument-serif-latin-400-italic', 'italic'],
]) {
  const base = 'node_modules/' + family
  await cp(base + '/files/' + filename + '.woff2', 'dist/' + alias + '.woff2')
  await cp(base + '/LICENSE', 'dist/' + alias + '-license.txt')
}
// Lens bounds use the same 800px reference width for every capture.
for (const p of projects) {
  if (p.liveUrl && !/^https:\/\/[^\s"<>]+$/.test(p.liveUrl)) throw Error('Invalid website URL for ' + p.slug)
  await Promise.all(
    p.lenses.map(({ image, box }, i) => {
      const [left, top, width, height] = box.map((v) => Math.round((v * 1872) / 800))
      return sharp('public/screens/' + image + '.webp')
        .extract({ left, top, width, height })
        .webp({ quality: 95 })
        .toFile(`dist/focus/${p.layout}-${i}.webp`)
    }),
  )
}

async function social(path, feature) {
  const icon = await sharp('public/icon.svg', { density: 360 }).resize(56).png().toBuffer()
  const mark = await sharp('src/wordmark.svg').resize(234).png().toBuffer()
  const capture = await sharp('public/screens/' + feature.cover.image + '.webp')
    .resize(724)
    .png()
    .toBuffer()
  const matte = await sharp({ create: { width: 740, height: 499, channels: 3, background: '#252b30' } })
    .png()
    .toBuffer()
  await sharp('public/art/' + feature.layout + '.webp')
    .resize(1200, 630)
    .composite([
      { input: icon, top: 30, left: 450 },
      { input: mark, top: 38, left: 516 },
      { input: matte, top: 105, left: 230 },
      { input: capture, top: 113, left: 238 },
    ])
    .jpeg({ quality: 89 })
    .toFile('dist' + path + 'share.jpg')
}
for (const ctx of editions) {
  const pages = [home(ctx), studioPage(ctx), work(ctx), ...ctx.projects.map((p) => project(p, ctx)), contact(ctx)]
  for (const route of pages) {
    const dir = 'dist' + route.path
    await mkdir(dir, { recursive: true })
    await writeFile(dir + 'index.html', page(route, ctx))
    routes.push({ path: route.path, neutral: route.path.slice(ctx.base.length) })
    if (!ctx.base)
      await social(
        route.path,
        projects.find((p) => p.path === route.path) ||
          (route.path === '/contact/' ? projects[3] : ['/studio/', '/work/'].includes(route.path) ? projects[1] : projects[0]),
      )
  }
  await writeFile('dist' + ctx.base + '/404.html', page(missing(ctx), ctx))
}
const origin = studio.origin
if (origin)
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map(
    ({ path, neutral }) =>
      `<url><loc>${origin + path}</loc>${alternates(neutral)
        .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${origin + href}"/>`)
        .join('')}</url>`,
  )
  .join('\n')}
</urlset>`,
  )
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n' + (origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''),
)
console.log(
  `Built ${routes.length} routes for ${studio.name}${origin ? ' at ' + origin : ''}.${studio.email ? '' : ' Contact delivery unset.'}`,
)
