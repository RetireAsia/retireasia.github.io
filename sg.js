(()=>{'use strict';const $=id=>document.getElementById(id),key='retireasia-sg-v1',defaults={age:40,birthMonth:12,years:20,wage:5000,growth:3,oa:50000,sa:40000,ma:30000,ra:0,frs:220400,bhs:79000},labels={age:'Age at start of projection year (2026)',birthMonth:'Birthday month (1–12)',years:'Projection years (up to age 65)',wage:'Monthly ordinary wages (S$)',growth:'Annual salary growth (%)',oa:'Ordinary Account (S$)',sa:'Special Account (S$)',ma:'MediSave Account (S$)',ra:'Retirement Account (S$)',frs:'Assumed Full Retirement Sum (S$)',bhs:'Assumed Basic Healthcare Sum (S$)'};let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}let rows=[];for(const k of Object.keys(defaults)){const l=document.createElement('label'),i=document.createElement('input');l.textContent=labels[k];Object.assign(i,{id:'sg_'+k,type:'number',required:true,min:k==='wage'?751:k==='age'?16:['years','birthMonth'].includes(k)?1:0,max:k==='birthMonth'?12:k==='age'?64:k==='years'?49:k==='growth'?15:1e9,step:['age','years','birthMonth'].includes(k)?1:'any',value:Number.isFinite(saved[k])?saved[k]:defaults[k]});if(['wage','oa','sa','ma','ra','frs','bhs'].includes(k))RetireNumbers.attach(i);if(['oa','sa','ma','ra'].includes(k))RetireNumbers.optional(i);l.append(i);$('sgInputs').append(l)}const money=n=>'S$ '+Math.round(n).toLocaleString('en-SG');const cols=['age','oa','sa','ma','ra','paid','interest'];function calculate(){rows=[];
globalThis.RetireSGProjection=null;
document.dispatchEvent(
  new CustomEvent('retireasia:sg-projection',{
    detail:null
  })
);
$('sgTotal').textContent='—';$('sgMetrics').textContent='';$('sgAnnual').textContent='';try{if(!$('sgForm').checkValidity())throw Error('Check input ranges.');const p=Object.fromEntries(Object.keys(defaults).map(k=>[k,RetireNumbers.read($('sg_'+k))]));rows=CPFModel.project(p);
const last=rows.at(-1);
globalThis.RetireSGProjection={
  currentAge:p.age,
  retirementAge:p.age+p.years,
  balances:{
    oa:last.oa,
    sa:last.sa,
    ma:last.ma,
    ra:last.ra
  }
};

document.dispatchEvent(
  new CustomEvent('retireasia:sg-projection',{
    detail:globalThis.RetireSGProjection
  })
);
try{
const cpfChart=document.getElementById('v24CpfAccum')||document.createElement('div');
cpfChart.id='v24CpfAccum';
$('sgMetrics').after(cpfChart);
globalThis.RetireFinancialChart.render(cpfChart,[
 {key:'total',label:'Total CPF balance',points:rows.map((r,i)=>[i,r.oa+r.sa+r.ma+r.ra])},
 ...[['oa','Ordinary Account','#2563eb'],['sa','Special Account','#9333ea'],['ma','MediSave','#0891b2'],['ra','Retirement Account','#ca8a04']].map(([k,label,color])=>({key:k,label,color,points:rows.map((r,i)=>[i,r[k]])}))
],{currency:'SGD',baseYear:new Date().getFullYear(),title:'Projected CPF account balances'});
}catch(chartError){
  console.error('CPF chart rendering failed',chartError);
}
$('sgTotal').textContent=money(last.oa+last.sa+last.ma+last.ra);$('sgMetrics').innerHTML=['oa','sa','ma','ra'].map(k=>`<div class="metric"><small>${k.toUpperCase()}</small><strong>${money(last[k])}</strong></div>`).join('');$('sgAnnual').innerHTML='<table><thead><tr>'+['Age','OA','SA','MA','RA','Cumulative contributions','Annual interest'].map(k=>`<th>${k}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cols.map(k=>`<td>${k==='age'?String(r[k]):r[k].toFixed(2).replace(/\B(?=(\d{3})+\.)/g,',')}</td>`).join('')+'</tr>').join('')+'</tbody></table>';try{localStorage.setItem(key,JSON.stringify(p));$('sgStatus').textContent='Inputs saved on this device.'}catch{$('sgStatus').textContent='Local saving unavailable.'}}catch(e){$('sgStatus').textContent=e.message}}$('sgForm').onsubmit=e=>{e.preventDefault();globalThis.RetireAnalytics?.track('calculator_started','sg');calculate();if(rows.length)globalThis.RetireAnalytics?.track('calculation_completed','sg')};

/* V2.4 Automatic Calculation */
{
  const scope=$('sgForm');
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
$('sgReset').onclick=()=>{if(confirm('Reset Singapore inputs?')){for(const k in defaults)RetireNumbers.write($('sg_'+k),defaults[k]);calculate()}};$('sgExcel').onclick=()=>{if(rows.length){RetireExcel.download('RetireAsia-SG-forecast.xlsx',['Age','Ordinary Account (SGD)','Special Account (SGD)','MediSave Account (SGD)','Retirement Account (SGD)','Cumulative Contributions (SGD)','Annual Interest (SGD)'],rows.map(r=>cols.map(k=>r[k])),[0]);globalThis.RetireAnalytics?.track('xlsx_download','sg')}};$('sgExport').onclick=()=>{if(!rows.length)return;const url=URL.createObjectURL(new Blob([RetireExcel.csv(['Age','Ordinary Account (SGD)','Special Account (SGD)','MediSave Account (SGD)','Retirement Account (SGD)','Cumulative Contributions (SGD)','Annual Interest (SGD)'],rows.map(r=>cols.map(k=>r[k])))],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='RetireAsia-SG-forecast.csv';a.click();globalThis.RetireAnalytics?.track('csv_download','sg');setTimeout(()=>URL.revokeObjectURL(url),1000)};calculate()})();
