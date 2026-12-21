'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
function surface(){
  const listeners={};
  return {addEventListener(k,f){listeners[k]=f},send(k,e){listeners[k](e)}};
}
const country={value:'my'}, analyticsConsent={}, analyticsStatus={dataset:{}};
const nodes={country,analyticsConsent,analyticsStatus,thFrame:{contentWindow:{}}};
const doc=Object.assign(surface(),{hidden:false,getElementById:k=>nodes[k],querySelectorAll:()=>[]});
const codes=['ph','vn','hk','tw','kr','jp'];
for(const c of codes)nodes[c+'Frame']=Object.assign(surface(),{contentDocument:surface()});
let now=0,poll,switchMarket;
const calls=[];
const host=Object.assign(surface(),{
  document:doc, Date:{now:()=>now},setInterval(f){poll=f},
  MutationObserver:class{constructor(f){switchMarket=f}observe(){}},
  RetireAnalyticsConfig:{websiteId:'12345678-1234-1234-1234-123456789abc'},
  navigator:{onLine:true},location:{hostname:'retireasia.ownmypace.com',pathname:'/'},
  localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),
  fetch(url,opts){calls.push(JSON.parse(opts.body).payload);return Promise.resolve()}
});
for(const p of ['usage-session.js','analytics.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,p),'utf8'),host);
function advance(ms){now+=ms;poll()}
function input(id,trusted=true){
  const target={id,required:true,value:'987654321',matches:()=>true,closest:()=>true};
  (nodes[country.value+'Frame']?.contentDocument||doc).send('input',{target,isTrusted:trusted});
}
function uses(){return calls.filter(x=>x.name==='qualified_usage').map(x=>x.data.country).join(',')}
input('a');advance(30000);
assert.equal(calls.length,0);
analyticsConsent.checked=true;analyticsConsent.onchange();
input('a',false);advance(30000);
assert.equal(uses(),'');
input('a');advance(30000);
assert.equal(uses(),'my');
assert.equal(calls.find(x=>x.name==='active_screen_time').data.seconds,60);
advance(90000);
doc.send('scroll');input('a');input('a');advance(15000);
assert.equal(uses(),'my');
input('b');advance(15000);
assert.equal(uses(),'my,my');
host.RetireAnalytics.resetUsage('my');
input('a');advance(29999);assert.equal(uses(),'my,my');
advance(1);
for(const c of ['sg','id',...codes]){
  country.value=c;switchMarket();input('a');advance(30000);
}
country.value='th';switchMarket();
function message(source,origin){host.send('message',{origin,source,data:{type:'retireasia:usage',action:'required0'}})}
message({},'null');message(nodes.thFrame.contentWindow,'https://example.com');advance(30000);
assert.equal(uses(),'my,my,my,sg,id,ph,vn,hk,tw,kr,jp');
message(nodes.thFrame.contentWindow,'null');advance(30000);
assert.equal(uses(),'my,my,my,sg,id,ph,vn,hk,tw,kr,jp,th');
assert.equal(JSON.stringify(calls).includes('987654321'),false);
// Hide before qualification, then expire while hidden.
country.value='sg';switchMarket();input('a');advance(5000);
doc.hidden=true;doc.send('visibilitychange');advance(120000);
doc.hidden=false;doc.send('visibilitychange');input('b');advance(30000);
assert.equal(uses().endsWith(',th'),true);
input('a');advance(15000);
assert.equal(uses().endsWith(',th,sg'),true);
const total=calls.length;
analyticsConsent.checked=false;analyticsConsent.onchange();advance(180000);
assert.equal(calls.length,total);
for(const [key,value] of [['doNotTrack','1'],['globalPrivacyControl',true],['onLine',false]]){
  host.navigator[key]=value;
  analyticsConsent.checked=true;analyticsConsent.onchange();
  input('a');advance(120000);
  assert.equal(calls.length,total);
  analyticsConsent.checked=false;analyticsConsent.onchange();
  delete host.navigator[key];
}
console.log('Ten-market usage adapter and consent checks passed');
