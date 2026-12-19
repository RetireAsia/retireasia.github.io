import {renderCare,readCare,careLabels} from '../shared/healthcare-ui.mjs';import {workbook,csvRows} from './xlsx.mjs';
import {longevity} from './longevity.mjs';import {parseMoney,formatMoney} from './features.mjs';
const tr=(a,b)=>document.getElementById('lang').value==='fil'?b:a;
const f=document.getElementById('longevity'),out=document.getElementById('longevity-out');
const prefix='ph_longevity_',lang=()=>document.getElementById('lang').value;let careRows=[];const mount=state=>{document.getElementById(prefix+'healthcare')?.remove();renderCare(f,state,'ph',lang(),'PHP',prefix);};mount({});const panel=document.createElement('div');panel.id='phCareComparison';out.parentNode.append(panel);const anchor=document.createElement('div');panel.append(anchor);const csv=document.createElement('button'),xlsx=document.createElement('button');for(const b of [csv,xlsx]){b.type='button';b.disabled=true;panel.append(b);}function names(){csv.textContent=tr('Export care CSV','I-export ang care CSV');xlsx.textContent=tr('Export care Excel','I-export ang care Excel');}names();function dl(data,type,ext){if(!careRows.length)return;const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='RetirePH-care.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}csv.onclick=()=>dl(csvRows(careRows),'text/csv','csv');xlsx.onclick=()=>dl(workbook(careRows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx');panel.hidden=true;new MutationObserver(()=>{const state=readCare(prefix);mount(state);names();panel.hidden=true;careRows=[];}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
for(const el of f.querySelectorAll('[data-money]'))RetireNumbers.attach(el);
for(const el of f.querySelectorAll('[data-money]'))el.addEventListener('change',()=>{try{el.value=formatMoney(parseMoney(el.value));el.setCustomValidity('')}catch{el.setCustomValidity(tr('Invalid amount','Hindi wastong halaga'))}});
for(const el of f.elements)el.addEventListener('input',()=>{el.setCustomValidity('');out.textContent='';out.parentNode.querySelector('[data-return-graph]')?.remove()});
f.onsubmit=e=>{e.preventDefault();try{const x=Object.fromEntries(new FormData(f));for(const k of ['capital','withdrawal','pension'])x[k]=parseMoney(x[k]);for(const k of ['age','rate','inflation','years'])x[k]=Number(x[k]);const care=readCare(prefix);x.healthcare=care.healthcareEnabled?care.healthcare:null;const r=longevity(x),z=longevity({...x,rate:0});const points=q=>[[x.age,x.capital],...q.rows.filter(a=>(a.month+1)%12===0).map(a=>[x.age+(a.month+1)/12,a.balance])];globalThis.RetireReturnGraph?.(out,[{label:x.rate+'%',points:points(r),shortfall:r.firstShortfall},{label:'0%',points:points(z),shortfall:z.firstShortfall}],{title:tr('Retirement savings (PHP) by calendar year','Ipon sa pagreretiro (PHP) ayon sa taon'),calendar:{currency:'PHP',origin:x.age,
baseYear:(globalThis.RetirePHProjection
  ?new Date().getFullYear()
    +x.age-globalThis.RetirePHProjection.currentAge
  :new Date().getFullYear())},shortfall:tr('First shortfall age','Edad sa unang kakulangan'),none:tr('Not reached','Hindi naabot')});panel.hidden=!care.healthcareEnabled;careRows=[];if(care.healthcareEnabled){const c=careLabels('ph',lang()),base=longevity({...x,healthcare:{...care.healthcare,careCost:0,careBenefit:0}});globalThis.RetireReturnGraph?.(anchor,[{label:c[14],points:points(r),shortfall:r.firstShortfall},{label:c[15],points:points(base),shortfall:base.firstShortfall}],{title:c[16]+' (PHP)',calendar:{currency:'PHP',origin:x.age,
baseYear:(globalThis.RetirePHProjection
  ?new Date().getFullYear()
    +x.age-globalThis.RetirePHProjection.currentAge
  :new Date().getFullYear())},none:tr('Not reached','Hindi naabot'),shortfall:tr('First shortfall age','Edad sa unang kakulangan')});careRows=[[tr('Age','Edad'),c[14],c[15]],...points(r).map((p,i)=>[p[0],p[1],points(base)[i][1]])];csv.disabled=xlsx.disabled=false;}try{window.parent.RetireAnalytics?.track('calculation_completed','ph')}catch{}out.textContent=r.monthsFunded===null?tr(`No funding shortfall within ${x.years} years`,`Walang kakulangan sa loob ng ${x.years} taon`):tr(`Full months funded: ${r.monthsFunded} (${Math.floor(r.monthsFunded/12)} years, ${r.monthsFunded%12} months). First shortfall age: ${(x.age+r.monthsFunded/12).toFixed(2)}`,`Buwang sapat ang pondo: ${r.monthsFunded} (${Math.floor(r.monthsFunded/12)} taon, ${r.monthsFunded%12} buwan). Edad sa unang kakulangan: ${(x.age+r.monthsFunded/12).toFixed(2)}`);}catch{panel.hidden=true;careRows=[];out.textContent=tr('Check inputs.','Suriin ang mga inilagay na halaga.')}};

f.requestSubmit();


/* V2.4 Automatic Calculation */
{
  const form=document.getElementById('longevity');
  let timer;

  function schedule(e){
    if(e&&!e.target.matches('input,select'))return;
    if(e?.target.type==='range'&&!e.target.id)return;

    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(form.checkValidity())form.requestSubmit();
    },300);
  }

  form.addEventListener('input',schedule);
  form.addEventListener('change',schedule);
  form.addEventListener('submit',()=>{
    clearTimeout(timer);
  },true);
}


/* V2.4 Philippines Projection Linkage */
{
  const key='retireasia-ph-linkage-v24';
  const fields=['age','capital','inflation'];
  let overrides={};
  let projectionReady=false;

  try{
    overrides=JSON.parse(
      localStorage.getItem(key)||'{}'
    )||{};
  }catch{}

  const linkPanel=document.createElement('div');
  linkPanel.style.cssText=
    'padding:12px;margin:12px 0;'+
    'background:#E8F1EF;border:1px solid #D4E2DF;'+
    'border-radius:10px';

  const status=document.createElement('p');
  const notice=document.createElement('p');
  const restore=document.createElement('button');
  restore.type='button';

  linkPanel.append(status,notice,restore);
  f.prepend(linkPanel);

  function save(){
    try{
      localStorage.setItem(
        key,JSON.stringify(overrides)
      );
    }catch{}
  }

  function clearResults(){
    out.textContent='';
    out.parentNode.querySelector(
      '[data-return-graph]'
    )?.remove();

    panel.hidden=true;
    careRows=[];
    csv.disabled=xlsx.disabled=true;
  }

  function apply(){
    const p=globalThis.RetirePHProjection;
    projectionReady=false;

    restore.textContent=tr(
      'Restore projected values',
      'Ibalik ang mga tinatayang halaga'
    );

    notice.textContent=tr(
      'Personal wealth only. Confirm statutory savings and pension separately.',
      'Personal na yaman lamang. Kumpirmahin nang hiwalay ang statutory savings at pensiyon.'
    );

    if(!p){
      restore.disabled=true;
      status.textContent=tr(
        'Waiting for a valid retirement projection.',
        'Naghihintay ng wastong pagtataya sa pagreretiro.'
      );
      clearResults();
      return;
    }

    const projected={
      age:p.retirementAge,
      capital:p.personalWealth,
      inflation:p.inflation
    };

    if(!Object.values(projected).every(
      v=>Number.isFinite(v)&&v>=0
    )){
      clearResults();
      restore.disabled=true;
      return;
    }

    projectionReady=true;
    restore.disabled=false;

    for(const name of fields){
      const el=f.elements.namedItem(name);
      if(!el)continue;

      if(Object.hasOwn(overrides,name)){
        el.value=overrides[name];
      }else{
        el.value=name==='capital'
          ?formatMoney(projected[name])
          :String(projected[name]);
      }
    }

    const count=fields.filter(
      name=>Object.hasOwn(overrides,name)
    ).length;

    status.textContent=count
      ?tr(
        'Manual overrides: ',
        'Manwal na pagbabago: '
      )+count
      :tr(
        'Linked to the main retirement projection',
        'Nakaugnay sa pangunahing plano sa pagreretiro'
      );

    clearResults();

    if(projectionReady&&f.checkValidity()){
      f.requestSubmit();
    }
  }

  for(const name of fields){
    const el=f.elements.namedItem(name);
    if(!el)continue;

    el.addEventListener('input',()=>{
      overrides[name]=el.value;
      save();

      status.textContent=tr(
        'Manual override active',
        'Aktibo ang manwal na pagbabago'
      );
    });
  }

  f.addEventListener('submit',e=>{
    if(projectionReady&&globalThis.RetirePHProjection)return;

    e.preventDefault();
    e.stopImmediatePropagation();
    clearResults();

    status.textContent=tr(
      'Complete a valid main retirement projection first.',
      'Kumpletuhin muna ang wastong pangunahing plano sa pagreretiro.'
    );
  },true);

  restore.addEventListener('click',()=>{
    overrides={};
    save();
    apply();
  });

  f.addEventListener('reset',()=>{
    overrides={};
    save();
    setTimeout(apply,0);
  });

  document.addEventListener(
    'retireasia:ph-projection',apply
  );

  document.getElementById('lang')
    .addEventListener('change',()=>{
      setTimeout(apply,0);
    });

  apply();
}
