(function(root){'use strict';
function project(p){const {age,years,balance,expense,pension,pensionAge,rate,inflation,pensionGrowth}=p;const valid=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;if(!Number.isInteger(age)||!valid(age,55,100)||!Number.isInteger(years)||!valid(years,1,110-age)||!valid(balance,0,1e12)||!valid(expense,0,1e8)||!valid(pension,0,1e8)||!Number.isInteger(pensionAge)||!valid(pensionAge,65,70)||!valid(rate,-50,30)||!valid(inflation,0,30)||!valid(pensionGrowth,0,30))throw Error('Check retirement inputs and projection horizon.');const api=p.healthcare?(typeof module!=='undefined'?require('./shared/healthcare-classic.js'):root.RetireHealthcare):null,care=api?api.validateHealthcare(p.healthcare):null;let b=balance,firstDepletion=null,firstShortfall=null;const rows=[];const factor=(1+rate/100)**(1/12);for(let y=0;y<years;y++){let cost=0,income=0,draw=0,growth=0,shortfall=0;for(let m=0;m<12;m++){const h=care?api.healthcareMonth(care,age,y*12+m):null;const e=expense*(1+inflation/100)**y+(h?h.medical+h.premiums+h.care-h.benefits:0);const i=age+y>=pensionAge?pension*(1+pensionGrowth/100)**(age+y-pensionAge):0;const g=b*(factor-1);b+=g;growth+=g;const need=Math.max(0,e-i),d=Math.min(b,need);b-=d;draw+=d;cost+=e;income+=i;shortfall+=need-d;if(need-d>1e-7&&firstShortfall===null)firstShortfall=y*12+m+1;if(b<1e-7&&need>0&&firstDepletion===null){b=0;firstDepletion=y*12+m+1;}}rows.push({age:age+y+1,balance:b,expense:cost,income,draw,growth,shortfall});}return {rows,firstDepletion,firstShortfall};}
if(typeof module!=='undefined'){module.exports={project};return;}
const $=s=>document.getElementById(s),key='retireasia-sg-sustain-v1',defaults={age:65,years:35,balance:200000,expense:3000,pension:1780,pensionAge:65,rate:3,inflation:2.5,pensionGrowth:0};let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};const fields=Object.keys(defaults),heads=['Age at year end','Accessible savings (SGD)','Annual expenses (SGD)','Annual pension (SGD)','Savings withdrawn (SGD)','Investment growth (SGD)','Unfunded expenses (SGD)'],cols=['age','balance','expense','income','draw','growth','shortfall'];let rows=[],exportHeads=heads,exportCols=cols;const prefix='sg_main_',mount=state=>{$(prefix+'healthcare')?.remove();root.RetireHealthcare.renderCare($('sgRetForm'),state,'sg','en','SGD',prefix);};mount(saved);const panel=document.createElement('div'),anchor=document.createElement('div');panel.id='sgCareComparison';panel.append(anchor);$('sgRetTable').before(panel);panel.hidden=true;for(const k of fields){const e=$('sgRet_'+k);e.value=Number.isFinite(saved[k])?saved[k]:defaults[k];if(['balance','expense','pension'].includes(k))RetireNumbers.attach(e);}const format=n=>RetireNumbers.display(n);
/* V2.4 Statutory Transfer Guard */
function statutoryTransferValid(){
  let transfer;
  try{
    transfer=JSON.parse(localStorage.getItem(
      'retireasia-v24-transfer-sg'
    )||'null');
  }catch{
    return false;
  }
  if(!transfer)return true;
  const p=globalThis.RetireSGProjection;
  return !!p&&
    transfer.projection===JSON.stringify(p)&&
    RetireNumbers.read($('sgRet_age'))===p.retirementAge;
}
function calculate(){rows=[];$('sgRetTable').textContent='';$('sgRetResult').textContent='';try{
if(!statutoryTransferValid()){
  /* V2.4 Remove invalid sustainability comparisons */
  document.getElementById('sgCalculator')
    ?.querySelectorAll('[data-return-graph]')
    .forEach(panel=>panel.remove());

  panel.hidden=true;
  anchor.replaceChildren();
  if(anchor.nextElementSibling?.matches('[data-return-graph]')){
    anchor.nextElementSibling.remove();
  }

  const result=$('sgRetResult');
  result.nextElementSibling?.matches('[data-return-graph]')&&
    result.nextElementSibling.remove();

  throw Error('Statutory benefits require reconfirmation.');
}
const p=Object.fromEntries(fields.map(k=>[k,RetireNumbers.read($('sgRet_'+k))]));const care=root.RetireHealthcare.readCare(prefix);p.healthcare=care.healthcareEnabled?care.healthcare:null;const r=project(p);rows=r.rows;panel.hidden=!care.healthcareEnabled;exportHeads=heads;exportCols=cols;if(care.healthcareEnabled){const base=project({...p,healthcare:{...care.healthcare,careCost:0,careBenefit:0}});root.RetireReturnGraph(anchor,[{label:'With additional care',points:[[p.age,p.balance],...r.rows.map(q=>[q.age,q.balance])],shortfall:r.firstShortfall===null?null:p.age+r.firstShortfall/12},{label:'Without additional care',points:[[p.age,p.balance],...base.rows.map(q=>[q.age,q.balance])],shortfall:base.firstShortfall===null?null:p.age+base.firstShortfall/12}],{title:'Long-term care scenario (SGD)',
calendar:{
  currency:'SGD',
  origin:p.age,
  baseYear:new Date().getFullYear()+p.age-RetireNumbers.read($('sg_age'))
},none:'Not reached',shortfall:'First shortfall age'});rows=rows.map((q,i)=>({...q,withoutCare:base.rows[i].balance}));exportHeads=[...heads,'Balance without additional care (SGD)'];exportCols=[...cols,'withoutCare'];}const z=project({...p,rate:0});root.RetireReturnGraph?.($('sgRetResult'),[{label:p.rate+'% return',points:[[p.age,p.balance],...r.rows.map(q=>[q.age,q.balance])],shortfall:r.firstShortfall===null?null:p.age+r.firstShortfall/12},{label:'0% return',points:[[p.age,p.balance],...z.rows.map(q=>[q.age,q.balance])],shortfall:z.firstShortfall===null?null:p.age+z.firstShortfall/12}],{title:'Retirement savings (SGD) by calendar year',
calendar:{
  currency:'SGD',
  origin:p.age,
  baseYear:new Date().getFullYear()+p.age-RetireNumbers.read($('sg_age'))
},shortfall:'First unfunded expense age',none:'Not reached'});const desc=m=>m===null?'Not reached during projection':`${Math.floor(m/12)} years ${m%12} months (age ${(p.age+m/12).toFixed(1)})`;$('sgRetResult').textContent='Savings depletion: '+desc(r.firstDepletion)+' · First unfunded expense: '+desc(r.firstShortfall)+' · Ending accessible savings: S$ '+format(rows.at(-1).balance);$('sgRetTable').innerHTML='<table><thead><tr>'+exportHeads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+exportCols.map(k=>'<td>'+(k==='age'?r[k]:format(r[k]))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';try{localStorage.setItem(key,JSON.stringify({...p,...care}))}catch{};return true;}catch(e){panel.hidden=true;$('sgRetResult').textContent=e.message;return false;}}
/* V2.4 Retirement Age Linkage */
{
  const field=$('sgRet_age');
  const storageKey='retireasia-sg-age-override-v24';
  let manual=false;
  const valueKey=storageKey+'-value';

  try{
    manual=localStorage.getItem(storageKey)==='true';
    const saved=localStorage.getItem(valueKey);
    if(manual&&saved!==null)field.value=saved;
  }catch{}

  const status=document.createElement('small');
  status.style.cssText=
    'display:block;margin:6px 0;color:#285E61';

  const restore=document.createElement('button');
  restore.type='button';
  restore.textContent='Use projected retirement age';
  restore.style.cssText=
    'background:#E8F1EF;color:#285E61;'+
    'border:1px solid #D4E2DF;min-height:48px';

  field.after(status,restore);

  function setManual(value){
    manual=value;
    try{
      localStorage.setItem(storageKey,String(value));
      if(value)localStorage.setItem(valueKey,field.value);
      else localStorage.removeItem(valueKey);
    }catch{}
  }

  function applyProjection(){
    const projection=globalThis.RetireSGProjection;
    const age=projection?.retirementAge;

    const supported=Number.isInteger(age)&&
      age>=55&&age<=100;

    restore.disabled=!supported;

    if(!supported){
      status.textContent=
        'Projected age unavailable or outside supported range. '+
        'Enter retirement age manually.';
      return;
    }

    if(manual){
      status.textContent=
        'Manual override — projected age: '+age;
      return;
    }

    RetireNumbers.write(field,age);

    status.textContent=
      'Automatically linked to projected retirement age';

    if($('sgRetForm').checkValidity())calculate();
  }

  field.addEventListener('input',()=>{
    setManual(true);
    status.textContent='Manual retirement age override';
  });

  $('sgRetReset').addEventListener('click',()=>{
    setManual(false);
    setTimeout(applyProjection,0);
  });

  restore.addEventListener('click',()=>{
    setManual(false);
    applyProjection();
  });

  document.addEventListener(
    'retireasia:sg-projection',
    applyProjection
  );

  applyProjection();
}

$('sgRetForm').onsubmit=e=>{e.preventDefault();root.RetireAnalytics?.track('calculator_started','sg');if(calculate())root.RetireAnalytics?.track('calculation_completed','sg');};

/* V2.4 Automatic Calculation */
{
  const scope=$('sgRetForm');
  let timer;

  const schedule=e=>{
    if(!e.target.matches('input,select,textarea'))return;
    if(e.target.type==='range'&&!e.target.id)return;
    if(e.target.closest('[data-return-graph]'))return;

    clearTimeout(timer);
    timer=setTimeout(()=>{
      const inputs=[...scope.querySelectorAll(
        'input,select,textarea'
      )];

      if(inputs.some(el=>
        !el.disabled&&el.willValidate&&!el.validity.valid
      ))return;

      calculate();
    },300);
  };

  scope.addEventListener('input',schedule);
  scope.addEventListener('change',schedule);
  scope.addEventListener('submit',()=>{
    clearTimeout(timer);
  },true);
}
$('sgReset').addEventListener('click',()=>{ /* separate reset intentionally; no implicit reset of drawdown inputs */ });$('sgRetReset').onclick=()=>{for(const k of fields)RetireNumbers.write($('sgRet_'+k),defaults[k]);mount({});calculate();};$('sgRetExcel').onclick=()=>{if(!statutoryTransferValid())return;if(rows.length){RetireExcel.download('RetireAsia-SG-sustainability.xlsx',exportHeads,rows.map(r=>exportCols.map(k=>r[k])),[0]);root.RetireAnalytics?.track('xlsx_download','sg');}};$('sgRetCSV').onclick=()=>{if(!statutoryTransferValid())return;if(!rows.length)return;const url=URL.createObjectURL(new Blob([RetireExcel.csv(exportHeads,rows.map(r=>exportCols.map(k=>r[k])))],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='RetireAsia-SG-sustainability.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);root.RetireAnalytics?.track('csv_download','sg');};calculate();})(globalThis);
