import assert from 'node:assert/strict'
import contact from '../api/contact.js'
const req={method:'POST',headers:{'content-type':'application/json'},body:{email:'demo@example.org',message:'Hello'}}
const res={status(n){this.code=n;return this},json(){return this.code}}
delete process.env.RESEND_API_KEY
assert.equal(await contact(req,res),503)
assert.equal(await contact({...req,body:{}},res),400)
process.env.RESEND_API_KEY='mock'
let payload
global.fetch=async(url,options)=>{payload=JSON.parse(options.body);return {ok:true}}
assert.equal(await contact(req,res),200)
assert.deepEqual(payload.to,['techashu219@gmail.com'])
assert.equal(payload.reply_to,req.body.email)
global.fetch=async()=>({ok:false})
assert.equal(await contact(req,res),502)
