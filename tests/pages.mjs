import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import assert from 'node:assert/strict'
const pages=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
assert.equal(pages.length,15)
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
assert.equal(home.match(/class="project-row"/g)?.length, 8)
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
