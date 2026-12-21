const assert=require('node:assert/strict'),a=require('./analytics');const id='12345678-1234-1234-1234-123456789abc';
assert.equal(a.payload('', 'visit'),null);assert.equal(a.payload(id,'salary_100000'),null);assert.equal(a.payload(id,'visit','100000'),null);assert.equal(a.source('https://www.facebook.com/private?salary=1000'),'social');assert.equal(a.source('https://private.example/secret?email=abc'),'other');assert.equal(a.source(''),'direct');const p=a.payload(id,'calculation_completed','id','100000','secret');assert.deepEqual(p.payload.data,{country:'id',device:'other',source:'other'});assert.equal(p.payload.url,'/');assert.equal(a.allowed('no','0',false,true),false);assert.equal(a.allowed('yes','1',false,true),false);assert.equal(a.allowed('yes','0',true,true),false);assert.equal(a.allowed('yes','0',false,false),false);assert.equal(a.allowed('yes','0',false,true),true);
const th=a.payload(id,'calculation_completed','th','mobile','direct');
assert.deepEqual(th.payload.data,{country:'th',device:'mobile',source:'direct'});
assert.deepEqual(Object.keys(th.payload.data).sort(),['country','device','source']);
assert.equal(a.payload(id,'salary_25000','th'),null);
assert.equal(a.payload(id,'balance_500000','th'),null);
assert.equal(a.payload(id,'holdings_123','th'),null);
assert.equal(a.allowed('no','0',false,true),false,'Thailand analytics remains off without opt-in');
assert.equal(a.allowed('yes','0',true,true),false,'Thailand analytics respects GPC');
assert.equal(a.allowed('yes','1',false,true),false,'Thailand analytics respects DNT');
console.log('Thailand analytics privacy and consent checks passed: 21 assertions');

/* Exercise actual browser-mode analytics and the real iframe bridge together.
   The network is intercepted; no telemetry leaves this test. */
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const {installThailandFrameHeightBridge}=require('./thailand/parent-frame-bridge');
const analyticsSource=fs.readFileSync(path.join(__dirname,'analytics.js'),'utf8');
function browserAudit({consent='no',pathname='/',dnt='0',gpc=false,online=true,market}={}){
 const calls=[],toggle={},status={dataset:{}},saved=new Map([['retireasia-analytics-consent-v1',consent]]);
 const host={URL,URLSearchParams,RetireAnalyticsConfig:{websiteId:id},navigator:{doNotTrack:dnt,globalPrivacyControl:gpc,onLine:online},location:{hostname:'retireasia.ownmypace.com',pathname},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},document:{referrer:'https://www.google.com/search?q=private-financial-input',getElementById:k=>k==='analyticsConsent'?toggle:k==='country'?{value:market}:status,querySelectorAll:()=>[]},matchMedia:()=>({matches:true}),fetch:(url,opts)=>{calls.push({url,opts});return Promise.resolve();}};
 vm.runInNewContext(analyticsSource,host);
 const trusted={},foreign={};let listener;
 host.addEventListener=(type,fn)=>{listener=fn;};host.removeEventListener=()=>{listener=null;};
 const cleanup=installThailandFrameHeightBridge({frame:{contentWindow:trusted},target:{style:{}},host});
 function send(source=trusted,event='calculation_completed'){listener({source,data:{type:'retireasia:thailand-analytics',event,salary:123456789,balance:987654321,metadata:{email:'private@example.test'}}});}
 return {calls,toggle,status,send,trusted,foreign,cleanup};
}
for(const options of [{},{consent:'yes',dnt:'1'},{consent:'yes',gpc:true},{consent:'yes',online:false},{consent:'yes',pathname:'/beta/'}]){
 const b=browserAudit(options);b.send();assert.equal(b.calls.length,0,'blocked context must send no telemetry');b.cleanup();
}
const b=browserAudit({consent:'yes'});assert.equal(b.calls.length,1,'consented production visit');assert.equal(b.status.dataset.state,'enabled');
b.send(b.foreign);b.send(b.trusted,'salary_123456789');assert.equal(b.calls.length,1,'reject foreign and unapproved events');
b.send();assert.equal(b.calls.length,2,'consented approved event');
const request=b.calls[1];assert.equal(request.url,'https://gateway.umami.is/api/send');assert.equal(request.opts.credentials,'omit');assert.equal(request.opts.referrerPolicy,'no-referrer');
const posted=JSON.parse(request.opts.body);assert.equal(posted.payload.name,'calculation_completed');assert.deepEqual(posted.payload.data,{country:'th',device:'mobile',source:'search'});
assert.deepEqual(posted,{type:'event',payload:{website:id,hostname:'retireasia.ownmypace.com',url:'/',title:'RetireAsia',name:'calculation_completed',data:{country:'th',device:'mobile',source:'search'}}},'exact permitted telemetry schema only');
assert.ok(!/987654321|private@example|private-financial-input/.test(request.opts.body),'financial input, identity and referrer query never forwarded');
// The fixture website UUID itself contains 123456789; inspect payload excluding that fixed identifier.
const {website,...eventPayload}=posted.payload;assert.ok(!JSON.stringify(eventPayload).includes('123456789'),'salary not forwarded');
b.toggle.checked=false;b.toggle.onchange();b.send();assert.equal(b.calls.length,2,'revocation stops subsequent requests');assert.equal(b.status.dataset.state,'disabled');b.cleanup();
console.log('TH56 browser-mode bridge-to-network privacy regression passed');

const direct=browserAudit({consent:'yes',market:'jp'});assert.equal(direct.calls.length,2);assert.equal(JSON.parse(direct.calls[1].opts.body).payload.data.country,'jp');direct.cleanup();
const delayed=browserAudit({market:'sg'});assert.equal(delayed.calls.length,0);delayed.toggle.checked=true;delayed.toggle.onchange();assert.equal(delayed.calls.length,2);assert.equal(JSON.parse(delayed.calls[1].opts.body).payload.data.country,'sg');delayed.toggle.checked=false;delayed.toggle.onchange();delayed.toggle.checked=true;delayed.toggle.onchange();assert.equal(delayed.calls.length,2);delayed.cleanup();
const blocked=browserAudit({consent:'yes',market:'kr',gpc:true});assert.equal(blocked.calls.length,0);blocked.cleanup();
console.log('Initial and restored market selection consent tests passed');

{
 const collectorSource=require('node:fs').readFileSync('analytics.js','utf8');
 require('node:assert/strict').ok(collectorSource.includes('sendCounter(event,country);if(!configured)return;'));
 require('node:assert/strict').ok(collectorSource.includes('!visitSent&&allowed'));
 require('node:assert/strict').ok(!collectorSource.includes('!selector || !configured'));
 console.log('Independent collector source checks passed');
}


// V2.7 regional entry: intercepted network, both collectors.
{
 const codes=['my','sg','id','th','ph','vn','hk','tw','kr','jp'];

 function regionalAudit(code,consent='yes',dnt='0',gpc=false,online=true,configured=true,route){
   const calls=[],toggle={},status={dataset:{}};
   const saved=new Map([['retireasia-analytics-consent-v1',consent]]);
   const host={
     URL,URLSearchParams,
     crypto:require('node:crypto').webcrypto,
     RetireAnalyticsConfig:{websiteId:configured?id:''},
     navigator:{doNotTrack:dnt,globalPrivacyControl:gpc,onLine:online},
     location:{
       hostname:'retireasia.ownmypace.com',
       pathname:route||'/markets/'+code+'/',
       search:''
     },
     localStorage:{
       getItem:k=>saved.get(k),
       setItem:(k,v)=>saved.set(k,v)
     },
     document:{
       referrer:'https://www.google.com/search?q=private',
       getElementById:k=>k==='analyticsConsent'?toggle:
         k==='country'?{value:code}:status,
       querySelectorAll:()=>[]
     },
     matchMedia:()=>({matches:true}),
     fetch:(url,opts)=>{
       calls.push({url,body:JSON.parse(opts.body)});
       return Promise.resolve();
     }
   };
   vm.runInNewContext(analyticsSource,host);
   host.RetireAnalytics.track('qualified_usage',code);
   return {calls,toggle,host};
 }

 for(const code of codes){
   const b=regionalAudit(code);
   const umami=b.calls.filter(x=>x.url.includes('umami.is'));
   const cf=b.calls.filter(x=>x.url.endsWith('/collect'));

   assert.equal(umami.length,3);
   assert.equal(cf.length,2);
   assert.ok(umami.every(x=>x.body.payload.url==='/markets/'+code+'/'));
   assert.equal(umami[2].body.payload.data.country,code);
   assert.equal(cf[0].body.event,'visit');
   assert.equal(cf[1].body.event,'qualified_usage');
   assert.equal(cf[1].body.market,code);
   assert.equal(cf[0].body.visitor,cf[1].body.visitor);
   assert.notEqual(cf[0].body.eventId,cf[1].body.eventId);
   assert.deepEqual(Object.keys(cf[1].body).sort(),
     ['event','eventId','market','visitor']);

   b.toggle.checked=false;
   b.toggle.onchange();
   b.host.RetireAnalytics.track('qualified_usage',code);
   assert.equal(b.calls.length,5);

   for(const args of [
     ['no','0',false,true],
     ['yes','1',false,true],
     ['yes','0',true,true],
     ['yes','0',false,false]
   ]){
     assert.equal(regionalAudit(code,...args).calls.length,0);
   }

   const independent=regionalAudit(code,'yes','0',false,true,false);
   assert.equal(independent.calls.length,2);
   assert.ok(independent.calls.every(x=>x.url.endsWith('/collect')));

   console.log('PASS: Regional analytics, both collectors and privacy:',code);
 }

 assert.equal(
   regionalAudit('my','yes','0',false,true,true,'/markets/invalid/').calls.length,
   0
 );
 console.log('PASS: All ten regional analytics routes verified');
 console.log('PASS: No telemetry sent to production');
}
