'use strict';
const country=document.getElementById('country');
function selectCountry(){
  document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choice===country.value)));
  const active=country.value==='my';
  document.documentElement.dataset.country=country.value;
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelector('#pending h2').textContent=country.options[country.selectedIndex].text.split(' — ')[0]+' — Coming soon';
  document.getElementById('calculator').hidden=!active;
  document.getElementById('sgCalculator').hidden=country.value!=='sg';
  document.getElementById('idCalculator').hidden=country.value!=='id';
  const philippines=country.value==='ph';
  document.getElementById('phCalculator').hidden=!philippines;
  if(philippines){const frame=document.getElementById('phFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./philippines/index.html';}
  const vietnam=country.value==='vn';
  document.getElementById('vnCalculator').hidden=!vietnam;
  if(vietnam){const frame=document.getElementById('vnFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./vietnam/index.html';}
  if(philippines||vietnam){const frame=document.getElementById(philippines?'phFrame':'vnFrame');if(typeof frame.dispatchEvent==='function')frame.dispatchEvent(new Event('retire-resize'));}
  const hk=country.value==='hk';
  document.getElementById('hkCalculator').hidden=!hk;
  if(hk){const frame=document.getElementById('hkFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./hong-kong/index.html';else if(typeof frame.dispatchEvent==='function')frame.dispatchEvent(new Event('retire-resize'));}
  const tw=country.value==='tw';
  document.getElementById('twCalculator').hidden=!tw;
  if(tw){const frame=document.getElementById('twFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./taiwan/index.html';else if(typeof frame.dispatchEvent==='function')frame.dispatchEvent(new Event('retire-resize'));}
  const kr=country.value==='kr';
  document.getElementById('krCalculator').hidden=!kr;
  if(kr){const frame=document.getElementById('krFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./korea/index.html';else if(typeof frame.dispatchEvent==='function')frame.dispatchEvent(new Event('retire-resize'));}
  const jp=country.value==='jp';
  document.getElementById('jpCalculator').hidden=!jp;
  if(jp){const frame=document.getElementById('jpFrame');if(frame.getAttribute('src')==='about:blank')frame.src='./japan/index.html';else if(typeof frame.dispatchEvent==='function')frame.dispatchEvent(new Event('retire-resize'));}
  const thailand=country.value==='th';
  document.getElementById('thCalculator').hidden=!thailand;
  document.getElementById('pending').hidden=active||country.value==='sg'||country.value==='id'||thailand||philippines||vietnam||hk||tw||kr||jp;
  const thailandError=document.getElementById('thLoadError');
  if(thailand){
    if(thailandError)thailandError.hidden=true;
    if(typeof window.loadThailandFrame==='function'){
      window.loadThailandFrame().catch(()=>{if(thailandError){thailandError.hidden=false;thailandError.textContent='Thailand calculator could not be loaded. Please reconnect and try again.';}});
    }else if(thailandError){
      thailandError.hidden=false;
      thailandError.textContent='Thailand calculator loader is unavailable. Please refresh the page.';
    }
  }
  try{localStorage.setItem('retireasia-country',country.value)}catch(e){}
}
try{const saved=localStorage.getItem('retireasia-country');if([...country.options].some(o=>o.value===saved))country.value=saved}catch(e){}
for(const id of ['phFrame','vnFrame','hkFrame','twFrame','krFrame','jpFrame']){const frame=document.getElementById(id);let observer;frame.addEventListener('load',()=>{observer?.disconnect();try{const doc=frame.contentDocument;if(!doc?.body)return;let pending=false;const resize=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;if(!frame.getClientRects().length)return;const body=doc.body;const h=Math.ceil(body.getBoundingClientRect().height+parseFloat(doc.defaultView.getComputedStyle(body).marginTop||0)+parseFloat(doc.defaultView.getComputedStyle(body).marginBottom||0)+4);if(h>0&&Math.abs(frame.offsetHeight-h)>2)frame.style.height=h+'px';});};observer=new ResizeObserver(resize);observer.observe(doc.body);frame.addEventListener('retire-resize',resize);resize();}catch{}});}
const requestedMarket=typeof location!=='undefined'?(location.pathname.match(/^\/markets\/(my|sg|id|th|ph|vn|hk|tw|kr|jp)(?:\/|$)/)?.[1] || new URLSearchParams(location.search).get('market')):null;if([...country.options].some(o=>o.value===requestedMarket))country.value=requestedMarket;
country.onchange=selectCountry;selectCountry();
document.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();country.value=b.dataset.choice;selectCountry();const target=document.getElementById(country.value==='my'?'calculator':country.value==='sg'?'sgCalculator':country.value==='id'?'idCalculator':country.value==='th'?'thCalculator':country.value==='ph'?'phCalculator':country.value==='vn'?'vnCalculator':country.value==='hk'?'hkCalculator':country.value==='tw'?'twCalculator':country.value==='kr'?'krCalculator':country.value==='jp'?'jpCalculator':'pending');target.scrollIntoView({behavior:'auto',block:'start'})}));
