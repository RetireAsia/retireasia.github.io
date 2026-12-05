'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const values = ['my','sg','id','th','ph','vn','hk','tw','kr','jp'];
const country = {
  value: 'my',
  options: values.map((value,i)=>({value,text:['Malaysia — EPF','Singapore — CPF','Indonesia — BPJS','Thailand — SSF / PVD','Philippines — SSS / GSIS','Vietnam — BHXH','Hong Kong — MPF','Taiwan — Labour Pension','South Korea — NPS','Japan — Pension'][i]})),
  get selectedIndex(){ return this.options.findIndex(x=>x.value===this.value); },
  onchange: null
};
const makePanel = id => ({id,hidden:false,scrollIntoView(){ this.scrolled=true; }});
const panels = Object.fromEntries(['calculator','sgCalculator','idCalculator','thCalculator','phCalculator','vnCalculator','hkCalculator','twCalculator','krCalculator','jpCalculator','pending'].map(id=>[id,makePanel(id)]));
const jpFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const krFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const twFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const hkFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const vnFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const phFrame={src:'about:blank',addEventListener(){},getAttribute(){return this.src;}};
const buttons = values.map(value=>({
  dataset:{choice:value}, attributes:{},
  setAttribute(k,v){this.attributes[k]=v;},
  addEventListener(type,fn){this[type]=fn;}
}));
const pendingHeading = {textContent:''};
const theme = {content:''};
const document = {
  documentElement:{dataset:{}},
  getElementById(id){return id==='country'?country:id==='phFrame'?phFrame:id==='vnFrame'?vnFrame:id==='hkFrame'?hkFrame:id==='twFrame'?twFrame:id==='krFrame'?krFrame:id==='jpFrame'?jpFrame:panels[id]||null;},
  querySelector(sel){if(sel==='#pending h2')return pendingHeading;if(sel==='meta[name=theme-color]')return theme;return null;},
  querySelectorAll(sel){return sel==='[data-choice]'?buttons:[];}
};
const stored = new Map();
const localStorage = {
  getItem(k){return stored.has(k)?stored.get(k):null;},
  setItem(k,v){stored.set(k,String(v));}
};
let thailandLoaderCalls=0;
const window={loadThailandFrame(){thailandLoaderCalls++;return Promise.resolve();}};
const context={document,localStorage,window,getComputedStyle:()=>({getPropertyValue:()=>'#101D32'})};
vm.runInNewContext(fs.readFileSync(require.resolve('./countries.js'),'utf8'),context);

function visiblePanel(){
  return Object.values(panels).filter(p=>!p.hidden).map(p=>p.id);
}
for(const value of ['my','th','sg','id','th','ph','vn','hk','tw','kr','jp']){
  country.value=value;
  country.onchange();
  const visible=visiblePanel();
  assert.equal(visible.length,1,`exactly one panel visible for ${value}`);
  const expected={my:'calculator',sg:'sgCalculator',id:'idCalculator',th:'thCalculator',ph:'phCalculator',vn:'vnCalculator',hk:'hkCalculator',tw:'twCalculator',kr:'krCalculator',jp:'jpCalculator'}[value];
  assert.equal(visible[0],expected,`correct panel visible for ${value}`);
  assert.equal(stored.get('retireasia-country'),value,`country selection persisted for ${value}`);
  assert.equal(buttons.find(b=>b.dataset.choice===value).attributes['aria-pressed'],'true',`selected state for ${value}`);
}
assert.equal(country.value,'jp');
assert.equal(jpFrame.src,'./japan/index.html');
assert.equal(krFrame.src,'./korea/index.html');
assert.equal(thailandLoaderCalls,2,'Thailand loader runs when Thailand is selected');
assert.equal(stored.has('retireasia-my-v1'),false,'country router does not overwrite Malaysia calculator data');
assert.equal(stored.has('retireasia-sg-v1'),false,'country router does not overwrite Singapore calculator data');
assert.equal(stored.has('retireasia-id-v1'),false,'country router does not overwrite Indonesia calculator data');
console.log('Ten-market country routing assertions passed');
