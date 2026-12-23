import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {join,dirname} from 'node:path'
import assert from 'node:assert/strict'
const pages=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
assert.equal(pages.length,12)
for(const page of pages){
 const html=readFileSync(join('dist',page),'utf8')
 assert.equal(html.match(/<h1\b/g)?.length,1,page)
 assert(html.includes('rel="canonical"'))
 for(const [,file] of html.matchAll(/(?:src|href|poster)="([^"]+)"/g)){
   if(/^(https?:|mailto:|#)/.test(file))continue
   assert(existsSync(join('dist',dirname(page),file.split(/[?#]/)[0])),page+' '+file)
 }
}
