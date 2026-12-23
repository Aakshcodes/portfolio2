export default async function contact(req,res){
 const finish=status=>res.status(status).json({ok:status===200})
 if(req.method!=='POST')return finish(405)
 if(!req.headers['content-type']?.startsWith('application/json'))return finish(415)
 if(req.headers['sec-fetch-site']==='cross-site')return finish(403)
 const {email,message}=req.body||{}
 if(typeof email!=='string'||email.length>180||!/^\S+@[^@\s]+\.\S+$/.test(email)||/[<>,;]/.test(email)||
    typeof message!=='string'||!message.trim()||message.length>2000)return finish(400)
 if(!process.env.RESEND_API_KEY)return finish(503)
 try{
   const response=await fetch('https://api.resend.com/emails',{
     method:'POST', signal:AbortSignal.timeout(8000),
     headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},
     body:JSON.stringify({from:process.env.RESEND_FROM||'Portfolio <onboarding@resend.dev>',
       to:['techashu219@gmail.com'],subject:'Portfolio inquiry',reply_to:email,text:message})
   })
   return finish(response.ok?200:502)
 }catch{return finish(502)}
}
