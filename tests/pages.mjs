import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import assert from 'node:assert/strict'
const pages=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
assert.equal(pages.length,14)
for(const page of pages){
 const html=readFileSync(join('dist',page),'utf8')
 assert.equal(html.match(/<h1\b/g)?.length,1,page)
 assert(html.includes('rel="canonical"'))
 for(const [,file] of html.matchAll(/(?:src|href|poster)="([^"]+)"/g)){
   if(/^(https?:|mailto:|#)/.test(file))continue
   assert(existsSync(join('dist',dirname(page),file.split(/[?#]/)[0])),page+' '+file)
 }
}

const home = readFileSync('dist/index.html', 'utf8')
assert.equal(home.match(/class="project-row"/g)?.length, 7)
for (const [slug, destination] of [
  ['arcos', 'https://arcos-studio.vercel.app/'],
  ['royal', 'https://the-royal-cafe.pages.dev/'],
  ['dame-vertical', '../../assets/projects/dame-vertical/video.mp4'],
]) {
  assert(home.includes('data-href="work/' + slug + '/index.html"'))
  const html = readFileSync('dist/work/' + slug + '/index.html', 'utf8')
  assert(html.includes(destination))
  assert(!html.includes('undefined'))
  assert(html.includes('href="../../index.html#work"'))
}

const intro = home.match(/<section class="hero"[\s\S]*?<\/section>/)[0]
assert.deepEqual([...intro.matchAll(/href="work\/([^/]+)\/index.html"/g)].map(m => m[1]),
  ['arcos', 'converza', 'royal', 'altavia', 'vaity'])
assert(intro.includes('class="cloth"'))
assert(!home.includes('bottle.js'))
assert(readFileSync('dist/work/vaity/index.html', 'utf8').includes('class="model-viewer"'))

assert(!home.toLowerCase().includes('malang'))
assert(!existsSync('dist/work/malang'))
assert(!existsSync('dist/assets/projects/malang'))
