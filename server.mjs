import './build.mjs'
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
const root = resolve('dist')
const types = {
  html: 'text/html; charset=utf-8',
  js: 'application/javascript',
  css: 'text/css',
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  woff2: 'font/woff2',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
}
const port = Number(process.env.PORT || 3000)
createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    let file = resolve(root, '.' + pathname)
    if (file !== root && !file.startsWith(root + sep)) throw Error()
    if (statSync(file).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(308, { Location: pathname + '/' })
        return res.end()
      }
      file += '/index.html'
    }
    const { size } = statSync(file)
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? Number(range[1]) : 0,
      end = range?.[2] ? Math.min(size - 1, Number(range[2])) : size - 1
    if (start > end) {
      res.writeHead(416, { 'Content-Range': 'bytes */' + size })
      return res.end()
    }
    if (range) res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
    res.writeHead(range ? 206 : 200, {
      'Content-Type': types[file.split('.').pop()] || 'application/octet-stream',
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
    })
    if (req.method === 'HEAD') return res.end()
    createReadStream(file, { start, end }).pipe(res)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Page not found')
  }
}).listen(port, '0.0.0.0', () => console.log('Portfolio listening on ' + port))
