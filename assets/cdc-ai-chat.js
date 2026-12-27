(()=>{'use strict';
if(document.getElementById('cdc-ai-chat'))return;
const lang=['en','de'].includes(document.documentElement.lang.slice(0,2))?document.documentElement.lang.slice(0,2):'hu';
const t={
hu:{button:'AI asszisztens',title:'CDC Dabas asszisztens',sub:'Ingatlankeresés és ügyfélszolgálat',hello:'Üdvözlöm! Segítek megtalálni a megfelelő ingatlant. Milyen otthont keres, és milyen árkategóriában?',privacy:'A válaszokat mesterséges intelligencia készíti az aktuális kínálat alapján. Az üzeneteket az OpenAI dolgozza fel. Kérjük, személyes adatot ne írjon ide.',suggest:['Eladó házat keresek Dabason','50 millió Ft alatti ingatlanok','El szeretném adni az ingatlanom'],placeholder:'Írja meg kérdését…',send:'Küldés',close:'Bezárás',reset:'Új beszélgetés',wait:'Az asszisztens válaszol…',error:'Az asszisztens most nem érhető el. Kérjük, próbálja később, vagy keresse az irodát.',limit:'Most elértük a beszélgetési korlátot. Kérjük, próbálja később, vagy keresse az irodát.',personal:'Kérjük, törölje a telefonszámot vagy e-mail-címet az üzenetből. Az irodát az alábbi gombbal érheti el.',call:'Iroda hívása',contact:'Kapcsolat',detail:'Ingatlan megnyitása',unknown:'Ár érdeklődésre'},
en:{button:'AI assistant',title:'CDC Dabas assistant',sub:'Property search and customer support',hello:'Welcome! I can help you find a property. What type of home and budget are you looking for?',privacy:'AI generates answers using current listings. OpenAI processes messages. Please do not enter personal information.',suggest:['Houses for sale in Dabas','Properties under HUF 50 million','I want to sell my property'],placeholder:'Type your question…',send:'Send',close:'Close',reset:'New conversation',wait:'The assistant is replying…',error:'The assistant is temporarily unavailable. Please try later or contact our office.',limit:'The chat limit has been reached. Please try later or contact the office.',personal:'Please remove the phone number or email address from your message. You can contact the office below.',call:'Call office',contact:'Contact',detail:'View property',unknown:'Price on request'},
de:{button:'KI-Assistent',title:'CDC Dabas Assistent',sub:'Immobiliensuche und Kundenservice',hello:'Willkommen! Ich helfe Ihnen bei der Immobiliensuche. Welche Immobilie suchen Sie und wie hoch ist Ihr Budget?',privacy:'KI erstellt Antworten anhand aktueller Angebote. OpenAI verarbeitet die Nachrichten. Bitte geben Sie keine personenbezogenen Daten ein.',suggest:['Häuser zum Verkauf in Dabas','Immobilien unter 50 Mio. HUF','Ich möchte meine Immobilie verkaufen'],placeholder:'Ihre Frage…',send:'Senden',close:'Schließen',reset:'Neues Gespräch',wait:'Der Assistent antwortet…',error:'Der Assistent ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später oder kontaktieren Sie unser Büro.',limit:'Das Chat-Limit ist erreicht. Bitte versuchen Sie es später oder kontaktieren Sie unser Büro.',personal:'Bitte entfernen Sie Telefonnummer oder E-Mail-Adresse aus Ihrer Nachricht. Kontaktieren Sie unser Büro über die Schaltfläche unten.',call:'Büro anrufen',contact:'Kontakt',detail:'Immobilie ansehen',unknown:'Preis auf Anfrage'}
}[lang];
const viewing={
hu:['Megnézném az ingatlant','Megtekintési kérés','Szeretném megtekinteni az alábbi ingatlant. Kérem, keressenek időpont-egyeztetéshez.'],
en:['Request a viewing','Viewing request','I would like to view this property. Please contact me to arrange a time.'],
de:['Besichtigung anfragen','Besichtigungsanfrage','Ich möchte diese Immobilie besichtigen. Bitte kontaktieren Sie mich zur Terminvereinbarung.']
}[lang];
let lastSubject='',lastMessage='';
function requestViewing(p){
 const subject=document.getElementById('cdcContactSubject'),message=document.getElementById('cdcContactMessage');
 const nextSubject=viewing[1]+' · '+p.type+' · '+p.city+' · '+p.path.split('/').pop().split('-')[0];
 const nextMessage=viewing[2]+'\nhttps://www.dabasingatlan.hu'+p.path;
 if(!subject.value.trim()||subject.value===lastSubject){subject.value=nextSubject;lastSubject=nextSubject;}
 if(!message.value.trim()||message.value===lastMessage){message.value=nextMessage;lastMessage=nextMessage;}
 else if(!message.value.includes(p.path)){message.value+='\n\n'+nextMessage;}
 document.getElementById('cdcContactStatus')?.classList.remove('is-visible');
 show(false);
 const form=document.getElementById('cdc-contact-form');
 form.style.scrollMarginTop='120px';form.scrollIntoView({block:'start'});
 document.getElementById('cdcContactName').focus({preventScroll:true});
}
const css=`
#cdc-ai-chat{font-family:inherit;color:#173c33;position:fixed;right:22px;bottom:22px;z-index:1100;line-height:1.45;font-size:15px;text-align:left}
#cdc-ai-chat *{box-sizing:border-box}
#cdc-ai-chat button,#cdc-ai-chat a{font:inherit;cursor:pointer;text-decoration:none}
#cdc-ai-chat button:focus-visible,#cdc-ai-chat a:focus-visible,#cdc-ai-chat input:focus-visible{outline:3px solid #c6a45e;outline-offset:3px}
#cdc-ai-chat .ai-launch{display:flex;align-items:center;gap:10px;border:1px solid #c6a45e;background:#12392f;color:#fff;border-radius:28px;padding:13px 18px;font-weight:700;box-shadow:0 6px 24px #12392f33}
#cdc-ai-chat .ai-launch svg{width:24px;height:24px;flex:none}
#cdc-ai-chat .ai-panel{padding:0;margin:0;width:380px;max-width:calc(100vw - 32px);height:min(610px,calc(100dvh - 40px));display:flex;flex-direction:column;background:#fff;border:1px solid #ded9cc;border-radius:20px;box-shadow:0 16px 70px #112f3450;overflow:hidden}
#cdc-ai-chat [hidden]{display:none!important}
#cdc-ai-chat .ai-header{background:#12392f;color:white;padding:18px 16px;display:flex;align-items:center;gap:12px}
#cdc-ai-chat .ai-header strong{display:block;font-size:17px}
#cdc-ai-chat .ai-header small{display:block;color:#e3ddcb;font-size:12px;margin-top:3px}
#cdc-ai-chat .ai-header button{background:#ffffff16;border:1px solid #ffffff33;color:white;width:38px;height:38px;border-radius:10px;flex:none;font-size:23px}
#cdc-ai-chat .ai-headtext{flex:1}
#cdc-ai-chat .ai-disclosure{font-size:12px;background:#f8f6ef;color:#536258;padding:9px 14px;border-bottom:1px solid #e8e2d5}
#cdc-ai-chat .ai-messages{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:15px;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin}
#cdc-ai-chat .ai-bubble{white-space:pre-wrap;overflow-wrap:anywhere;max-width:93%;border-radius:14px;padding:11px 13px;background:#f1f3ee;color:#173c33;align-self:flex-start;text-align:left}
#cdc-ai-chat .ai-user{background:#174438;color:white;align-self:flex-end}
#cdc-ai-chat .ai-card{display:block;border:1px solid #d7ddcf;border-radius:12px;background:#fff;padding:11px;color:#12392f}
#cdc-ai-chat .ai-view{display:block;width:100%;background:#12392f;color:white;border:none;border-radius:10px;padding:11px 8px;font-size:14px;font-weight:700;margin-top:5px}
#cdc-ai-chat .ai-card strong{display:block;font-size:15px}
#cdc-ai-chat .ai-card span{display:block;font-size:13px;color:#526357}
#cdc-ai-chat .ai-card b{display:block;color:#12392f;margin-top:6px}
#cdc-ai-chat .ai-quick{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
#cdc-ai-chat .ai-quick button{background:#fff;border:1px solid #c6a45e;border-radius:15px;color:#12392f;padding:8px 11px;text-align:left;font-size:13px}
#cdc-ai-chat .ai-form{display:flex;gap:7px;padding:12px;border-top:1px solid #e3e1d8;align-items:center}
#cdc-ai-chat input{flex:1;min-width:0;font:inherit;font-size:16px;border:1px solid #d3d9ce;border-radius:11px;background:white;padding:11px;color:#142d26}
#cdc-ai-chat .ai-send{background:#12392f;border:0;color:white;border-radius:11px;padding:12px;font-weight:700}
#cdc-ai-chat button:disabled{opacity:.55;cursor:default}
#cdc-ai-chat .ai-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px 12px;font-size:12px;color:#536258;flex-wrap:wrap}
#cdc-ai-chat .ai-footer a,#cdc-ai-chat .ai-footer button{font-size:12px;font-weight:600;color:#164438;text-decoration:underline;background:none;border:0;padding:4px 0}
@media(max-width:760px){#cdc-ai-chat{right:12px;bottom:calc(82px + env(safe-area-inset-bottom,0px))}#cdc-ai-chat .ai-panel{width:calc(100vw - 24px);max-width:420px;height:min(570px,calc(100dvh - 112px - env(safe-area-inset-bottom,0px)))}#cdc-ai-chat .ai-launch{padding:10px 14px;font-size:14px}}
`;
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const root=document.createElement('div');root.id='cdc-ai-chat';
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a;};
const launch=el('button','ai-launch');launch.type='button';launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-controls','cdc-ai-panel');
const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('fill','none');icon.setAttribute('aria-hidden','true');const path=document.createElementNS(icon.namespaceURI,'path');path.setAttribute('d','M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4A8.5 8.5 0 1 1 20.5 11.5Z M8 11.5h8 M8 15h5');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.7');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');icon.append(path);launch.append(icon,document.createTextNode(t.button));
const panel=el('div','ai-panel');panel.id='cdc-ai-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',t.title);
const header=el('div','ai-header'),headtext=el('div','ai-headtext');headtext.append(el('strong','',t.title),el('small','',t.sub));const close=el('button','','×');close.type='button';close.setAttribute('aria-label',t.close);header.append(headtext,close);
const disclosure=el('div','ai-disclosure',t.privacy);
const feed=el('div','ai-messages');feed.setAttribute('role','log');feed.setAttribute('aria-live','polite');
const form=el('form','ai-form');const input=el('input');input.type='text';input.placeholder=t.placeholder;input.setAttribute('aria-label',t.placeholder);input.maxLength=600;input.autocomplete='off';const send=el('button','ai-send',t.send);send.type='submit';form.append(input,send);
const footer=el('div','ai-footer');const call=el('a','',t.call);call.href='tel:+36709777820';const contact=el('a','',t.contact);contact.href=(lang==='hu'?'/':'/'+lang+'/')+'#kapcsolat';const reset=el('button','',t.reset);reset.type='button';footer.append(call,contact,reset);
panel.append(header,disclosure,feed,form,footer);root.append(panel,launch);document.body.append(root);
let messages=[],busy=false,generation=0,controller=null;
function scroll(){feed.scrollTop=feed.scrollHeight;}
function bubble(text,role){const b=el('div','ai-bubble'+(role==='user'?' ai-user':''),text);feed.append(b);scroll();return b;}
function begin(){generation++;controller?.abort();controller=null;busy=false;send.disabled=false;messages=[];feed.replaceChildren();bubble(t.hello,'assistant');const quick=el('div','ai-quick');for(const q of t.suggest){const b=el('button','',q);b.type='button';b.addEventListener('click',()=>submit(q));quick.append(b);}feed.append(quick);input.value='';scroll();}
function show(open){panel.hidden=!open;launch.hidden=open;launch.setAttribute('aria-expanded',String(open));if(open){close.focus();scroll();}else launch.focus();}
function card(p){if(!p||typeof p.path!=='string'||!/^\/(?:en\/|de\/)?ingatlan\/[a-z0-9-]+$/.test(p.path))return;const a=el('a','ai-card');a.href=p.path;a.append(el('strong','',[p.type,p.city].filter(Boolean).join(' · ')),el('span','',[p.deal,p.areaM2?p.areaM2+' m²':''].filter(Boolean).join(' · ')),el('b','',p.priceHuf?new Intl.NumberFormat(lang==='hu'?'hu-HU':lang==='de'?'de-DE':'en-GB',{maximumFractionDigits:0}).format(p.priceHuf)+(lang==='hu'?' Ft':' HUF')+(/kiad/i.test(p.deal)?(lang==='hu'?' / hó':lang==='de'?' / Monat':' / month'):''):t.unknown),el('span','',t.detail+' →'));const group=el('div','ai-result'),view=el('button','ai-view',viewing[0]);view.type='button';view.addEventListener('click',()=>requestViewing(p));group.append(a,view);feed.append(group);}
async function submit(value){const q=String(value||'').trim();if(!q||busy||q.length>600)return;feed.querySelector('.ai-quick')?.remove();input.value='';bubble(q,'user');messages.push({role:'user',content:q});busy=true;send.disabled=true;const my=++generation;controller=new AbortController();const loading=bubble(t.wait,'assistant');try{let history=messages.slice(-10);while(history.reduce((n,m)=>n+m.content.length,0)>8500)history.shift();const r=await fetch('https://admin.dabasingatlan.hu/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang,messages:history}),credentials:'omit',signal:controller.signal});const data=await r.json();if(my!==generation)return;loading.remove();if(!r.ok||typeof data.answer!=='string'){bubble(data.error==='personal_data'?t.personal:r.status===429?t.limit:t.error,'assistant');messages.pop();return;}bubble(data.answer,'assistant');messages.push({role:'assistant',content:data.answer});if(Array.isArray(data.listings))data.listings.slice(0,3).forEach(card);scroll();}catch(e){if(my===generation){loading.remove();bubble(t.error,'assistant');messages.pop();}}finally{if(my===generation){busy=false;send.disabled=false;controller=null;}}}
launch.addEventListener('click',()=>show(true));close.addEventListener('click',()=>show(false));reset.addEventListener('click',begin);contact.addEventListener('click',()=>show(false));form.addEventListener('submit',e=>{e.preventDefault();submit(input.value);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.stopPropagation();show(false);}});begin();
})();