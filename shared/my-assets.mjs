import {ASSET_KEYS,projectAssets} from './assets.mjs';
import {compareDrawdown} from './drawdown.mjs';
import {renderCare,readCare} from './healthcare-ui.mjs';
let exportRows=[],exportHeaders=[];
const $=id=>document.getElementById(id),names=['Cash in bank / deposits','Unit trusts','Stocks and shares','Other liquid assets'],colors=['#2563eb','#8b5cf6','#d97706','#64748b'],money=n=>'RM '+Math.round(n).toLocaleString('en-MY'),key='retireasia-my-assets-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
const fields=$('myAssetFields');for(const [id,def] of [['myAssetHorizon',35]]){const v=saved[id];$(id).value=Number.isInteger(v)&&v>=Number($(id).min)&&v<=100?v:def;}
for(const [i,k] of ASSET_KEYS.entries()){const group=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=names[i];group.append(legend);const grid=document.createElement('div');grid.className='fields';for(const [prop,label,min] of [['balance','Current value (RM)',0],['monthlySaving','Monthly addition (RM)',0],['annualReturn','Annual growth (%)',-99.99]]){const l=document.createElement('label');l.textContent=label;const input=document.createElement('input');Object.assign(input,{id:'myAsset_'+k+'_'+prop,type:'number',min,step:'any',value:Number.isFinite(saved[k]?.[prop])&&saved[k][prop]>=min?saved[k][prop]:0});if(prop!=='annualReturn'){RetireNumbers.attach(input);RetireNumbers.optional(input);}l.append(input);grid.append(l);}group.append(grid);fields.append(group);}
renderCare(fields,saved,'my','en','MYR','my_');const careAge=document.createElement('input');Object.assign(careAge,{type:'number',min:18,max:100,step:1,value:saved.careRetirementAge??60});careAge.id='my_careRetirementAge';const ageLabel=document.createElement('label');ageLabel.textContent='Retirement age for healthcare scenario';ageLabel.append(careAge);$('my_healthcareFields').prepend(ageLabel);careAge.disabled=!$('my_healthcareEnabled').checked;$('my_healthcareEnabled').addEventListener('change',()=>{careAge.disabled=!$('my_healthcareEnabled').checked;render()});
const headers=['Year','Bank','Unit trusts','Shares','Other liquid','Accessible EPF','Locked EPF','Accessible total','Total wealth','Cumulative shortfall','Accessible without returns'];
function render(){try{const assets=Object.fromEntries(ASSET_KEYS.map(k=>[k,Object.fromEntries(['balance','monthlySaving','annualReturn'].map(p=>{const el=$('myAsset_'+k+'_'+p);if(!el.validity.valid)throw new Error('Enter valid asset values');return [p,el.value.trim()===''?0:RetireNumbers.read(el)];}))]));const years=p.years,epf=RetireModel.accumulate(p),projection=projectAssets({assets,years});const combined=projection.rows.map((r,i)=>r.total+epf[i].balance);$('myAssetTotal').textContent=money(combined.at(-1));$('myAssetBreakdown').innerHTML=[['EPF',epf.at(-1).balance],...ASSET_KEYS.map((k,i)=>[names[i],projection.balances[k]])].map(([n,v])=>'<div class="metric"><small>'+n+'</small><strong>'+money(v)+'</strong></div>').join('');
const FC=globalThis.RetireFinancialChart;
const palette=FC.palette;
const now=FC.calendarYear();
const retirementYear=FC.calendarYear(years);
const assetSeries=(rows)=>ASSET_KEYS.map((k,i)=>({
  key:k,
  label:names[i],
  color:palette[k],
  points:rows.map(r=>[r.year,r.balances[k]])
}));

FC.render($('myAssetGraph'),[
  {
    key:'total',
    label:'Combined wealth',
    points:combined.map((v,i)=>[i,v])
  },
  {
    key:'statutory',
    label:'EPF',
    points:epf.map((r,i)=>[i,r.balance])
  },
  ...assetSeries(projection.rows)
],{
  currency:'MYR',
  baseYear:now,
  title:'Projected retirement wealth'
});
const horizon=Number($('myAssetHorizon').value);if(!$('myAssetHorizon').value||!Number.isInteger(horizon)||horizon<1||horizon>100)throw new Error('Invalid horizon');const age=$('myEpfAge').valueAsNumber,access=globalThis.RetireMyEPFAccess.project({...p,age,flexible:age<55?RetireNumbers.read($('myEpfFlexible')):0,emas:age>=55&&age<60?RetireNumbers.read($('myEpfEmas')):0});const statutoryTranches=[{balance:access.accessible,month:0},{balance:access.locked,month:Math.max(0,((access.retirementAge<55?55:60)-access.retirementAge)*12)}];const care=readCare('my_'),input={...{assets:Object.fromEntries(ASSET_KEYS.map(k=>[k,{balance:projection.balances[k],annualReturn:assets[k].annualReturn}])),years:horizon,monthlyExpense:p.withdrawal,inflation:p.indexed?p.inflation:0,statutoryBalance:access.total,statutoryReturn:p.rate,statutoryTranches},retirementAge:access.retirementAge,healthcare:care.healthcareEnabled?care.healthcare:null};const result=compareDrawdown(input),baseline=care.healthcareEnabled?compareDrawdown({...input,healthcare:{...care.healthcare,careCost:0,careBenefit:0}}).withReturn:null;const w=result.withReturn,z=result.withoutReturn;$('myAssetDuration').textContent=w.firstShortfall===null?'At least '+horizon+' years':Math.floor(w.monthsFunded/12)+' years '+w.monthsFunded%12+' months';
const retirementGraphs=$('myAssetRetGraph');
retirementGraphs.replaceChildren();

const drawdownGraph=document.createElement('div');
drawdownGraph.id='myIndividualDrawdownGraph';
retirementGraphs.append(drawdownGraph);

FC.render(drawdownGraph,[
  {
    key:'total',
    label:'Total wealth',
    points:w.rows.map(r=>[r.year,r.total])
  },
  ...assetSeries(w.rows),
  {
    key:'statutory',
    label:'Accessible EPF',
    points:w.rows.map(r=>[r.year,r.statutoryAvailable])
  },
  {
    key:'restricted',
    label:'Locked EPF',
    points:w.rows.map(r=>[r.year,r.locked])
  }
],{
  currency:'MYR',
  baseYear:retirementYear,
  title:'Individual asset drawdown'
});

const sustainabilityGraph=document.createElement('div');
sustainabilityGraph.id='mySustainabilityGraph';
retirementGraphs.append(sustainabilityGraph);

FC.render(sustainabilityGraph,[
  {
    key:'total',
    label:'Accessible funds with returns',
    points:w.rows.map(r=>[r.year,r.accessible])
  },
  {
    key:'noReturn',
    label:'Accessible funds without returns',
    dash:true,
    points:z.rows.map(r=>[r.year,r.accessible])
  }
],{
  currency:'MYR',
  baseYear:retirementYear,
  title:'Retirement funding sustainability'
});
exportHeaders=[...headers,...(baseline?['Accessible without additional care']:[])];
if(baseline){
  const careGraph=document.createElement('div');
  careGraph.id='myCareGraph';
  retirementGraphs.append(careGraph);

  FC.render(careGraph,[
    {
      key:'total',
      label:'With additional care',
      points:w.rows.map(r=>[r.year,r.accessible])
    },
    {
      key:'noReturn',
      label:'Without additional care',
      dash:true,
      points:baseline.rows.map(r=>[r.year,r.accessible])
    }
  ],{
    currency:'MYR',
    baseYear:retirementYear,
    title:'Long-term care scenario (MYR)'
  });
}
exportRows=w.rows.map((r,i)=>[r.year,...ASSET_KEYS.map(k=>r.balances[k]),r.statutoryAvailable,r.locked,r.accessible,r.total,r.shortfall,z.rows[i].accessible,...(baseline?[baseline.rows[i].accessible]:[])]);$('myAssetRetTable').innerHTML=table(exportHeaders,exportRows.map(r=>r.map((v,i)=>i?money(v):v)));try{localStorage.setItem(key,JSON.stringify({...assets,myAssetHorizon:horizon,...care,careRetirementAge:Number(careAge.value)}));}catch{}}catch(e){$('myAssetTotal').textContent='Check asset inputs';$('myAssetBreakdown').replaceChildren();$('myAssetGraph').replaceChildren();$('myAssetDuration').textContent='Check inputs';$('myAssetRetGraph').replaceChildren();$('myAssetRetTable').replaceChildren();exportRows=[];}}
$('myEpfAccess').addEventListener('input',render);fields.addEventListener('input',render);$('inputs').addEventListener('input',render);$('reset').addEventListener('click',()=>queueMicrotask(render));render();

for(const id of ['myAssetHorizon','withdrawInputs'])$(id).addEventListener('input',render);$('indexed').addEventListener('change',render);$('myAssetReset').onclick=()=>{for(const el of fields.querySelectorAll('input[id^="myAsset_"]'))RetireNumbers.write(el,0);$('my_healthcare').remove();renderCare(fields,{},'my','en','MYR','my_');$('my_healthcareFields').prepend(ageLabel);careAge.value=60;careAge.disabled=true;$('my_healthcareEnabled').addEventListener('change',()=>{careAge.disabled=!$('my_healthcareEnabled').checked;render()});$('myAssetHorizon').value=35;render();};$('myAssetExcel').onclick=()=>{if(exportRows.length)RetireExcel.download('RetireAsia-MY-combined.xlsx',exportHeaders,exportRows,[0]);};$('myAssetCSV').onclick=()=>{if(!exportRows.length)return;const url=URL.createObjectURL(new Blob([RetireExcel.csv(exportHeaders,exportRows)],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='RetireAsia-MY-combined.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
