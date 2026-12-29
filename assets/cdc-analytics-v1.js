(() => {
  'use strict';
  if (!['www.dabasingatlan.hu','dabasingatlan.hu'].includes(location.hostname)) return;
  const ID = 'G-0XFNDT96KD', KEY = 'cdc-analytics-consent-v1', TTL = 180 * 86400000;
  const lang = /^\/(en|de)(?:\/|$)/i.exec(location.pathname)?.[1]?.toLowerCase() || 'hu';
  const copy = {
    hu: { title:'Statisztikai sütik', description:'A Google Analytics segítségével mérjük a weboldal látogatottságát, ha ehhez hozzájárul. Elutasítás esetén az oldal ugyanúgy használható.', details:'Adatkezelési tájékoztató', accept:'Elfogadom', reject:'Elutasítom', settings:'Sütibeállítások', close:'Bezárás', notice:'A Google Analytics 4 statisztikai mérése kizárólag hozzájárulás esetén indul el. A mérés célja a weboldal használatának és az ingatlan-adatlapok látogatottságának megismerése. A Google a böngésző és eszköz technikai adatait, sütiazonosítókat, a megtekintett oldalakat és a látogatás forrását kezelheti. A statisztikai sütik és a hozzájárulási választás megőrzési ideje legfeljebb 180 nap. A választás bármikor módosítható a Sütibeállítások gombbal.', google:'Google adatvédelmi tájékoztatója'},
    en: { title:'Analytics cookies', description:'With your consent, Google Analytics helps us measure website traffic. You can use the entire website without accepting analytics.', details:'Privacy information', accept:'Accept', reject:'Reject', settings:'Cookie settings', close:'Close', notice:'Google Analytics 4 runs only with your consent to measure website usage and property page visits. Google may process browser and device information, cookie identifiers, viewed pages and traffic sources. Analytics cookies and your consent choice are stored for up to 180 days. You can change your choice at any time using Cookie settings.', google:'Google privacy policy'},
    de: { title:'Statistik-Cookies', description:'Mit Ihrer Einwilligung hilft uns Google Analytics, die Nutzung der Website zu messen. Die Website ist auch ohne Statistik-Cookies vollständig nutzbar.', details:'Datenschutzhinweise', accept:'Akzeptieren', reject:'Ablehnen', settings:'Cookie-Einstellungen', close:'Schließen', notice:'Google Analytics 4 wird nur mit Ihrer Einwilligung zur Messung der Website-Nutzung und der Immobilienaufrufe eingesetzt. Google kann Browser- und Geräteinformationen, Cookie-Kennungen, aufgerufene Seiten und Besucherquellen verarbeiten. Statistik-Cookies und Ihre Einwilligungsentscheidung werden bis zu 180 Tage gespeichert. Sie können Ihre Wahl jederzeit über die Cookie-Einstellungen ändern.', google:'Google-Datenschutzerklärung'}
  }[lang];
  const privacyUrl = 'https://policies.google.com/privacy';
  let choice=null, loaded=false, lastPath='', timer;
  function read() {
    try {
      const item=JSON.parse(localStorage.getItem(KEY)||'null');
      return item && ['yes','no'].includes(item.choice) && Number.isFinite(item.at) && Date.now()-item.at<TTL ? item.choice : null;
    } catch { return null; }
  }
  function save(value) {
    choice=value;
    try { localStorage.setItem(KEY, JSON.stringify({choice:value,at:Date.now()})); } catch {}
  }
  function cleanUrl(raw) {
    if(!raw) return '';
    try {
      const u=new URL(raw,location.origin);
      if (!['https:','http:'].includes(u.protocol)) return '';
      return u.origin+(u.origin===location.origin?u.pathname:'/');
    } catch { return ''; }
  }
  function pageView() {
    if (!loaded || choice!=='yes') return;
    const path=location.pathname;
    if(path===lastPath) return;
    const previous=lastPath;
    lastPath=path;
    window.gtag('event','page_view',{send_to:ID,page_location:cleanUrl(location.href),page_title:document.title,page_referrer:previous?location.origin+previous:cleanUrl(document.referrer||'')});
  }
  function scheduleView(){clearTimeout(timer);timer=setTimeout(pageView,0);}
  function start() {
    if(loaded || choice!=='yes') return;
    loaded=true;window['ga-disable-'+ID]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,page_location:cleanUrl(location.href),page_referrer:cleanUrl(document.referrer||'')});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;tag.referrerPolicy='no-referrer';document.head.appendChild(tag);
    scheduleView();
  }
  function clearCookies(){
    const names=document.cookie.split(';').map(x=>x.split('=')[0].trim()).filter(n=>/^_ga(?:_|$)/.test(n));
    const domains=['','; Domain='+location.hostname,'; Domain=.dabasingatlan.hu'];
    for(const n of names) for(const d of domains) document.cookie=n+'=; Max-Age=0; Path=/; SameSite=Lax'+d+(location.protocol==='https:'?'; Secure':'');
  }
  const panel=document.createElement('aside');panel.id='cdcAnalyticsConsent';panel.className='cdc-analytics-consent';panel.hidden=true;panel.setAttribute('aria-label',copy.title);
  const title=document.createElement('strong');title.textContent=copy.title;
  const description=document.createElement('p');description.textContent=copy.description+' ';
  const details=document.createElement('a');details.textContent=copy.details;details.href='#cdcAnalyticsPrivacy';
  details.addEventListener('click',e=>{e.preventDefault();if(document.getElementById('modal')?.classList.contains('open')&&typeof window.closeM==='function')window.closeM();document.getElementById('cdcAnalyticsPrivacy')?.scrollIntoView({block:'center',behavior:'smooth'});panel.hidden=true;});
  description.append(details);
  const actions=document.createElement('div');actions.className='cdc-analytics-actions';
  const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;};
  const reject=button(copy.reject,()=>{const wasLoaded=loaded;window['ga-disable-'+ID]=true;save('no');clearCookies();panel.hidden=true;if(wasLoaded)location.reload();});
  const accept=button(copy.accept,()=>{save('yes');panel.hidden=true;start();});
  const close=button(copy.close,()=>{panel.hidden=true;});close.hidden=true;
  actions.append(reject,accept,close);panel.append(title,description,actions);document.body.append(panel);
  const modal=document.getElementById('modal');
  function placePanel(){const parent=modal?.classList.contains('open')?modal:document.body;if(panel.parentNode!==parent)parent.append(panel);panel.inert=false;}
  if(modal)new MutationObserver(placePanel).observe(modal,{attributes:true,attributeFilter:['class']});
  function addLinks() {
    const target=document.querySelector('.footer > div')||document.querySelector('.footer');
    if(target&&!target.querySelector('[data-analytics-settings]')){
      const separator=document.createTextNode(' · ');
      const settings=button(copy.settings,()=>{placePanel();close.hidden=!choice;panel.hidden=false;reject.focus();});
      settings.dataset.analyticsSettings='';target.append(separator,settings);
    }
    const legal=document.querySelector('#adatvedelem .legal');
    if(legal&&!legal.querySelector('#cdcAnalyticsPrivacy')){
      const info=document.createElement('div');info.id='cdcAnalyticsPrivacy';
      const text=document.createElement('p');text.textContent=copy.notice+' ';
      const link=document.createElement('a');link.href=privacyUrl;link.textContent=copy.google;link.target='_blank';link.rel='noopener noreferrer';
      text.append(link);info.append(text);legal.append(info);
    }
  }
  addLinks();const footer=document.querySelector('.footer');if(footer)new MutationObserver(addLinks).observe(footer,{childList:true});
  for(const name of ['pushState','replaceState']){
    const original=history[name];history[name]=function(...args){const result=original.apply(this,args);scheduleView();return result;};
  }
  addEventListener('popstate',scheduleView);
  addEventListener('storage',e=>{if(e.key!==KEY)return;const next=read();if(choice==='yes'&&next!=='yes'){window['ga-disable-'+ID]=true;clearCookies();location.reload();}else if(next==='yes'){choice=next;panel.hidden=true;start();}else{choice=next;panel.hidden=Boolean(next);}});
  choice=read();
  if(choice==='yes')start();else{window['ga-disable-'+ID]=true;clearCookies();panel.hidden=choice==='no';placePanel();}
})();