(function(root){'use strict';
const events=new Set(['qualified_usage','active_screen_time','visit','country_selected','calculator_started','calculation_completed','csv_download','xlsx_download']);
const countries=new Set(['my','sg','id','th','ph','vn','hk','tw','kr','jp','none']);
function source(ref){try{const h=new URL(ref).hostname.toLowerCase();if(/(^|\.)google\.[a-z.]+$/.test(h))return 'search';if(['facebook.com','instagram.com','linkedin.com','tiktok.com','x.com','twitter.com'].some(x=>h===x||h.endsWith('.'+x)))return 'social';if(['retireasia.github.io','retireasia.ownmypace.com'].includes(h))return 'internal';return 'other';}catch{return 'direct';}}
function payload(id,event,country='none',device='other',ref='direct'){if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)||!events.has(event)||!countries.has(country))return null;return {type:'event',payload:{website:id,hostname:'retireasia.ownmypace.com',url:'/',title:'RetireAsia',name:event==='visit'?undefined:event,data:{country,device:['mobile','desktop','other'].includes(device)?device:'other',source:['search','social','internal','other','direct'].includes(ref)?ref:'other'}}};}
function campaign(query){const p=new URLSearchParams(query);const source=p.get('utm_source'),medium=p.get('utm_medium'),name=p.get('utm_campaign');return {campaign_source:['organic','facebook','instagram','tiktok','youtube','linkedin','partner','whatsapp'].includes(source)?source:'other',campaign_medium:['search','social','referral','community','video'].includes(medium)?medium:'other',campaign_name:/^(market_(my|sg|id|th|ph|vn|hk|tw|kr|jp)|launch_v2|education|tutorial|creator)$/.test(name||'')?name:'other'};}
function allowed(consent,dnt,gpc,online){return consent==='yes'&&dnt!=='1'&&gpc!==true&&online!==false;}
if(typeof module!=='undefined'){module.exports={source,payload,allowed,campaign};return;}
const key='retireasia-analytics-consent-v1';let consent='no',visitSent=false,initialMarketSent=false;try{consent=localStorage.getItem(key)||'no'}catch{}const id=root.RetireAnalyticsConfig?.websiteId||'';const configured=!!payload(id,'visit');
const counterEndpoint='https://retireasia-analytics.purple-hall-fa52.workers.dev';
function sendCounter(event,market){
  if(!['visit','qualified_usage'].includes(event))return;
  try{
    if(!allowed(consent,navigator.doNotTrack,navigator.globalPrivacyControl,navigator.onLine)||location.hostname!=='retireasia.ownmypace.com')return;
    const key='retireasia-counter-visitor-v1';
    let visitor=localStorage.getItem(key);
    if(!visitor){visitor=crypto.randomUUID();localStorage.setItem(key,visitor);}
    const body={event,visitor,market,eventId:crypto.randomUUID()};
    fetch(counterEndpoint+'/collect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
  }catch{}
}
function track(event,country='none',seconds){try{if(!allowed(consent,navigator.doNotTrack,navigator.globalPrivacyControl,navigator.onLine)||location.hostname!=='retireasia.ownmypace.com'||(!['/','/index.html'].includes(location.pathname)&&!/^\/markets\/(my|sg|id|th|ph|vn|hk|tw|kr|jp)(?:\/|\/index\.html)?$/.test(location.pathname)))return;sendCounter(event,country);if(!configured)return;const data=payload(id,event,country,matchMedia('(pointer:coarse)').matches?'mobile':'desktop',source(document.referrer));if(!data)return;const entry=location.pathname.match(/^\/markets\/(my|sg|id|th|ph|vn|hk|tw|kr|jp)(?:\/|\/index\.html)?$/);if(entry)data.payload.url='/markets/'+entry[1]+'/';
if(event==='active_screen_time'){
  if(!Number.isSafeInteger(seconds)||seconds<1)return;
  data.payload.data.seconds=seconds;
}
if(location.search)Object.assign(data.payload.data,campaign(location.search));fetch('https://gateway.umami.is/api/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});}catch{}}
function visit(){if(!visitSent&&allowed(consent,navigator.doNotTrack,navigator.globalPrivacyControl,navigator.onLine)){visitSent=true;track('visit');}if(!initialMarketSent&&allowed(consent,navigator.doNotTrack,navigator.globalPrivacyControl,navigator.onLine)){const market=document.getElementById('country')?.value;if(countries.has(market)&&market!=='none'){initialMarketSent=true;track('country_selected',market);}}}

function installUsage(){
  const selector=document.getElementById('country');
  if(!root.RetireUsageSession || !selector)return {};
  let market,session,start,flushed;
  const enabled=()=>allowed(consent,navigator.doNotTrack,navigator.globalPrivacyControl,navigator.onLine);
  function flush(t){
    const seconds=session.drainScreenTime();
    if(seconds)track('active_screen_time',market,seconds);
    flushed=t;
  }
  function sync(action,field,mandatory){
    if(!enabled()){session=null;return;}
    const now=Date.now();
    if(session && market!==selector.value){
      session.tick(now-start);
      flush(now-start);
      session=null;
    }
    if(!session){
      market=selector.value;
      if(!countries.has(market)||market==='none')return;
      start=now;
      flushed=0;
      session=root.RetireUsageSession.createSession(name=>track(name,market));
      session.visibility(0,!document.hidden);
    }
    const t=now-start;
    if(action==='hide'||action==='show')session.visibility(t,action==='show');
    else if(action==='edit'&&!document.hidden)session.input(t,field,mandatory);
    else if(action==='scroll'&&!document.hidden)session.interact(t);
    else if(action==='reset'&&!document.hidden)session.reset(t);
    else session.tick(t);
    if(action==='hide'||action==='reset'||t-flushed>=60000)flush(t);
  }
  function resetUsage(code){if(code===selector.value)sync('reset');}
  const seen=new WeakSet();
  function bind(doc,code){
    if(!doc||seen.has(doc))return;
    seen.add(doc);
    doc.addEventListener('scroll',()=>{
      if(!code||code===selector.value)sync('scroll');
    },true);
    doc.addEventListener('input',e=>{
      const el=e.target;
      if(!e.isTrusted || !el.matches('input,select') || el.disabled ||
         /lang|consent/i.test(el.id)||el.type==='hidden')return;
      if(code ? code!==selector.value : !el.closest('#'+({my:'calculator',sg:'sgCalculator',id:'idCalculator'}[selector.value]||'inactiveCalculator')))return;
      const key=(el.id||el.name||'').replace(/Range$/,'');
      const control=el.type==='range'?doc.getElementById(key):el;
      sync('edit',key,!!control?.required);
    },true);
    if(code)doc.addEventListener('click',e=>{
      if(!e.isTrusted||code!==selector.value)return;
      const button=e.target.closest('button')?.id;
      if(button==='reset')resetUsage(code);
      if(['hk','tw','kr','jp'].includes(code)){
        if(button==='csv')track('csv_download',code);
        if(button==='excel')track('xlsx_download',code);
      }
    },true);
  }
  bind(document);
  for(const code of ['ph','vn','hk','tw','kr','jp']){
    const frame=document.getElementById(code+'Frame');
    if(!frame)continue;
    const attach=()=>bind(frame.contentDocument,code);
    frame.addEventListener('load',attach);
    attach();
  }
  const thai=document.getElementById('thFrame');
  root.addEventListener('message',e=>{
    if(!thai||selector.value!=='th'||e.source!==thai.contentWindow||
       e.origin!=='null'||e.data?.type!=='retireasia:usage')return;
    const a=e.data.action;
    if(['required0','required1','required2'].includes(a))sync('edit',a,true);
    else if(['scroll','reset','edit'].includes(a))sync(a);
  });
  document.addEventListener('visibilitychange',()=>sync(document.hidden?'hide':'show'));
  root.addEventListener('pagehide',()=>sync('hide'));
  root.addEventListener('pageshow',()=>sync(document.hidden?'hide':'show'));
  root.addEventListener('offline',()=>{session=null;});
  root.addEventListener('online',()=>sync());
  new MutationObserver(()=>sync()).observe(document.documentElement,{attributes:true,attributeFilter:['data-country']});
  root.setInterval(()=>sync(),1000);
  sync();
  return {resetUsage,sync};
}
const usage=installUsage();
root.RetireAnalytics=Object.freeze({track,resetUsage:usage.resetUsage});
const toggle=document.getElementById('analyticsConsent'),status=document.getElementById('analyticsStatus');const bannerToggle=document.getElementById('bannerAnalyticsConsent');if(bannerToggle)bannerToggle.onchange=()=>{toggle.checked=bannerToggle.checked;toggle.onchange();};function show(){toggle.checked=consent==='yes';toggle.disabled=false;if(bannerToggle){bannerToggle.checked=toggle.checked;bannerToggle.disabled=toggle.disabled;}status.dataset.state=consent==='yes'?'enabled':'disabled';status.textContent=consent==='yes'?'Optional usage analytics enabled.':'Optional usage analytics disabled.';}toggle.onchange=()=>{consent=toggle.checked?'yes':'no';try{localStorage.setItem(key,consent)}catch{}show();visit();usage.sync?.();};show();visit();
document.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>track('country_selected',b.dataset.choice)));
})(globalThis);
