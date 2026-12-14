import { gzipSync } from 'node:zlib'
import http from 'node:http'
import { readFile, stat, readdir } from 'node:fs/promises'
import { watch } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, sep, extname } from 'node:path'
import enquiry from './api/enquiry.js'
const root = resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.woff2': 'font/woff2',
  '.css': 'text/css',
  '.mjs': 'text/javascript',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
}
if (process.argv.includes('--dev')) {
  const build = () => execFileSync(process.execPath, ['build.mjs'], { stdio: 'inherit' })
  build()
  let timer
  for (const dir of ['src', 'public'])
    watch(dir, { recursive: true }, () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        try {
          build()
        } catch {
          console.error('Build failed. Edit to retry.')
        }
      }, 140)
    })
}

const port = Number(process.env.PORT || 4173)
async function find(pathname) {
  let file = root
  for (const segment of pathname.split('/').filter(Boolean)) {
    if (segment.includes('\\') || !(await readdir(file)).includes(segment)) throw Error('Not found')
    file = resolve(file, segment)
    if (!file.startsWith(root + sep)) throw Error('Unknown path')
  }
  return file
}
function serve(req, res, code, file, bytes) {
  const ext = extname(file)
  const headers = {
    'Content-Type': types[ext] || 'text/plain; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Cache-Control': ['.woff2', '.jpg', '.webp'].includes(ext) ? 'public, max-age=86400' : 'no-cache',
    Vary: 'Accept-Encoding',
  }
  if (
    bytes.length > 1024 &&
    ['.html', '.css', '.mjs', '.svg', '.xml'].includes(ext) &&
    /\bgzip\b/.test(req.headers['accept-encoding'] || '')
  ) {
    bytes = gzipSync(bytes)
    headers['Content-Encoding'] = 'gzip'
  }
  res.writeHead(code, { ...headers, 'Content-Length': bytes.length })
  res.end(req.method === 'HEAD' ? undefined : bytes)
}
http
  .createServer(async (req, res) => {
    try {
      const { pathname, search } = new URL(req.url, 'http://localhost')
      if (pathname === '/api/enquiry' || pathname === '/api/enquiry/') return await enquiry(req, res)
      let file = await find(decodeURIComponent(pathname))
      if ((await stat(file)).isDirectory()) {
        if (!pathname.endsWith('/')) {
          res.writeHead(308, { Location: '/' + pathname.replace(/^\/+/, '') + '/' + search })
          res.end()
          return
        }
        file = resolve(file, 'index.html')
      } else if (pathname.endsWith('/')) throw Error()
      serve(req, res, 200, file, await readFile(file))
    } catch {
      const locale = req.url.match(/^\/(it|fr|de|pt|es|nl|zh|ja|ru|fil|sv)(?:\/|$)/)?.[1] || ''
      const fallback = await readFile(resolve(root, locale, '404.html')).catch(() =>
        Buffer.from('Page unavailable'),
      )
      serve(req, res, 404, '404.html', fallback)
    }
  })
  .listen(port, '127.0.0.1', () => console.log('ExtraCompass preview at http://127.0.0.1:' + port))
