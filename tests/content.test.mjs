import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import { projects } from '../src/catalogue.mjs'
import { studio } from '../src/en.mjs'

const files = new Set(
  readdirSync('dist', { recursive: true, withFileTypes: false }).map((p) => '/' + p.replaceAll('\\', '/')),
)
const paths = ['/', '/work/', '/contact/', ...projects.map((p) => p.path)]
const read = (name) => readFileSync('dist' + name, 'utf8')
const check = (file) => assert(files.has(file), 'Missing file or letter case mismatch in ' + file)
test('Project catalogue, screenshots and focus crops', async () => {
  assert.equal(projects.length, 6)
  assert.equal(new Set(paths).size, 9)
  const captures = new Set()
  for (const p of projects) {
    assert.match(p.path, /^\/work\/[a-z-]+\/$/)
    for (const key of ['summary', 'architecture', 'limits', 'problem', 'discipline', 'detail', 'roles'])
      assert(p[key]?.length)
    assert(p.steps.length >= 4)
    assert.equal(p.lenses.length, 2)
    if (p.demo) assert.equal(new URL(p.demo).protocol, 'https:')
    for (const { path, description } of p.assets) {
      assert(description)
      captures.add(path)
      for (const [suffix, width] of [
        ['', 1872],
        ['-sm', 800],
        ['-thumb', 180],
      ]) {
        const src = path.replace('.webp', suffix + '.webp')
        check(src)
        const img = await sharp('dist' + src).metadata()
        assert.equal(img.width, width, src)
      }
      const markup = read(p.path + 'index.html')
      assert(markup.includes(path))
      assert(!markup.includes('undefined'))
    }
    for (const i of [0, 1]) check('/focus/' + p.layout + '-' + i + '.webp')
  }
  assert.equal(captures.size, 33)
})
test('Every page, fragment, local asset, CSS URL and social card resolves with exact case', async () => {
  const titles = new Set(),
    descriptions = new Set()
  for (const path of [...paths, '/404.html']) {
    const html = read(path.endsWith('/') ? path + 'index.html' : path)
    assert.equal((html.match(/<h1\b/g) || []).length, 1)
    assert(html.includes('lang="en"'))
    assert(html.includes('ExtraCompass'))
    titles.add(html.match(/<title>([^<]+)/)[1])
    descriptions.add(html.match(/name="description" content="([^"]+)/)[1])
    if (path !== '/404.html') {
      const social = path + 'share.jpg'
      check(social)
      assert(html.includes('property="og:image" content="' + (studio.origin || '') + social + '"'))
      const { width, height } = await sharp('dist' + social).metadata()
      assert.equal(width, 1200)
      assert.equal(height, 630)
      assert.equal(html.includes('rel="canonical"'), !!studio.origin)
    } else assert(html.includes('noindex'))
    const urls = [...html.matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1])
    for (const match of html.matchAll(/srcset="([^"]*)"/g))
      for (const option of match[1].split(',')) urls.push(option.trim().split(' ')[0])
    for (const href of urls) {
      if (href.startsWith('mailto:')) {
        assert(studio.email)
        continue
      }
      if (href.startsWith('data:text/plain')) continue
      if (href.startsWith('https://')) {
        assert(href.startsWith(studio.origin + '/') || projects.some((p) => p.demo === href))
        continue
      }
      assert(href.startsWith('/') || href.startsWith('#'), href)
      const target = new URL(href, 'https://test.invalid' + path)
      const file = target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname
      check(file)
      if (target.hash) assert(read(file).includes('id="' + target.hash.slice(1) + '"'), href)
    }
  }
  assert.equal(titles.size, paths.length + 1)
  assert.equal(descriptions.size, titles.size)
  for (const file of files) {
    if (file.endsWith('.css'))
      for (const match of read(file).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) check(match[1])
    if (file.endsWith('.mjs')) execFileSync(process.execPath, ['--check', 'dist' + file])
    if (/\.(mjs|html|css|txt|xml)$/.test(file))
      assert.doesNotMatch(
        read(file),
        /localhost|127\.0\.0\.1|[A-Z]:\\|file:\/\/|undefined%|process\.env|api_key/i,
        file,
      )
  }
})
test('Configuration controls mail delivery, sitemap and indexing', () => {
  const contact = read('/contact/index.html')
  assert.equal(contact.includes('mailto:'), !!studio.email)
  assert.equal(files.has('/sitemap.xml'), !!studio.origin)
  if (studio.origin) {
    assert(read('/robots.txt').includes(studio.origin + '/sitemap.xml'))
    for (const path of paths)
      assert(read('/sitemap.xml').includes('<loc>' + studio.origin + path + '</loc>'))
  } else assert(!read('/robots.txt').includes('Sitemap:'))
  for (const p of projects) assert.equal(read(p.path + 'index.html').includes('Open live demo'), !!p.demo)
})
