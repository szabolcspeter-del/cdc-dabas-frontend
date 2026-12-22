const URL_BASE='https://udfxcjvcksizisnbdbif.supabase.co';
const BUCKET='cdc-property-media';
function headers(){
 const key=process.env.SUPABASE_SECRET_KEY||'';
 if(process.env.SUPABASE_URL!==URL_BASE||!key)throw Error('Adatbázis-kapcsolat nincs beállítva.');
 const h={apikey:key,'Content-Type':'application/json'};
 if(!key.startsWith('sb_secret_'))h.Authorization='Bearer '+key;
 return h;
}
async function request(path,body,method='POST',extra={}){
 const response=await fetch(URL_BASE+path,{method,headers:{...headers(),...extra},body:body===undefined?undefined:JSON.stringify(body),redirect:'error'});
 if(!response.ok)throw Error('Adatbázis-kérés sikertelen ('+response.status+').');
 if(response.status===204)return null;
 return response.json();
}
async function rpc(name,args={}){return request('/rest/v1/rpc/'+name,args)}
async function signRecords(records){
 const attachments=records.flatMap(r=>['Fotók','Alaprajz'].flatMap(f=>r.fields?.[f]||[])).filter(a=>a.path);
 const paths=[...new Set(attachments.map(a=>a.path))], signed=new Map();
 for(let i=0;i<paths.length;i+=100){
 const list=await request('/storage/v1/object/sign/'+BUCKET,{paths:paths.slice(i,i+100),expiresIn:7200});
 for(const item of list){const suffix=item.signedURL||item.signedUrl;if(suffix&&suffix.startsWith('/object/sign/'))signed.set(item.path,URL_BASE+'/storage/v1'+suffix);else if(suffix&&suffix.startsWith('/storage/v1/object/sign/'))signed.set(item.path,URL_BASE+suffix);}
 }
 for(const a of attachments){if(!signed.has(a.path))throw Error('Nem elérhető ingatlanfotó.');a.url=signed.get(a.path);delete a.path;}
 return records;
}
async function published(withImages=true){const data=await rpc('cdc_published');return withImages?signRecords(data):data}

module.exports={rpc,published,signRecords};
