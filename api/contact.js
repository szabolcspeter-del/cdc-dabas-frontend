import {rpc} from '../lib/supabase.cjs';
import {createHmac} from 'node:crypto';

const origins = new Set(['https://www.dabasingatlan.hu','https://dabasingatlan.hu','https://www.cdcdabas.hu','https://cdcdabas.hu']);
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  if(req.headers.origin && !origins.has(req.headers.origin)) return res.status(403).json({error:'Tiltott kérés'});
  const data=req.body;
  if(!data || typeof data!=='object' || Array.isArray(data)) return res.status(400).json({error:'Érvénytelen kérés'});
  const str=k=>typeof data[k]==='string'?data[k].trim():'';
  const name=str('name'),email=str('email'),phone=str('phone'),subject=str('subject'),message=str('message');
  if(!name||name.length>150||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||phone.length>80||subject.length>250||!message||message.length>5000||data.consent!==true) return res.status(400).json({error:'Hiányzó vagy érvénytelen adat'});
  try {
    const forwarded=req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
    const ip=String(forwarded).split(',')[0].trim();
    const ipHash=createHmac('sha256',process.env.SUPABASE_SECRET_KEY||'').update(ip).digest('hex');
    const sent=await rpc('cdc_contact_send',{p_name:name,p_email:email,p_phone:phone,p_subject:subject,p_message:message,p_ip_hash:ipHash});
    if(sent.error==='rate_limit') return res.status(429).json({error:'Túl sok kérés. Próbálja később.'});
    if(!sent.request_id) return res.status(503).json({error:'Az e-mail szolgáltatás átmenetileg nem elérhető.'});
    for(let i=0;i<10;i++){
      await new Promise(resolve=>setTimeout(resolve,700));
      const result=await rpc('cdc_contact_result',{p_request:sent.request_id});
      if(result.status==='accepted') return res.status(200).json({ok:true});
      if(result.status==='failed') return res.status(502).json({error:'A levelezőszolgáltatás nem fogadta el az üzenetet.'});
    }
    return res.status(503).json({error:'A küldés állapota nem igazolható.'});
  }catch(e){return res.status(503).json({error:'Az üzenetküldés átmenetileg nem elérhető.'});}
}
