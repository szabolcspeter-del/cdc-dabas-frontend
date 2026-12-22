import {rpc} from '../lib/supabase.mjs';
export default async function handler(req,res) {
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 try{
 const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):req.body||{};
 const id=String(body.id||'').trim();
 if(!/^rec[a-zA-Z0-9]+$/.test(id))return res.status(400).json({error:'Invalid record id'});
 const data=await rpc('cdc_view',{p_id:id,p_unique:body.unique===true});
 if(!data)return res.status(404).json({error:'Property not available'});
 return res.status(200).json({ok:true,...data});
 }catch(e){return res.status(500).json({error:'Could not update view counters'});}
}