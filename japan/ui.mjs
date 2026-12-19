const optionalAssets=new Set(["bankBalance","bankSaving","bankRate","unitTrustBalance","unitTrustSaving","unitTrustRate","sharesBalance","sharesSaving","sharesRate","otherLiquidBalance","otherLiquidSaving","otherLiquidRate","otherIncome"]);
import {renderCare,readCare,careLabels} from '../shared/healthcare-ui.mjs';
import {retirement} from './retirement.mjs';
import {workbook,csvRows} from '../philippines/xlsx.mjs';
const $=id=>document.getElementById(id),key='retireasia-jp-v1',keys=['bank','unitTrust','shares','otherLiquid'];
const groups=[['Pension and retirement','年金と退職',[['age','Current age','現在の年齢',40],['retire','Retirement age','退職年齢',60],['qualifyingMonths','Qualifying months','受給資格期間（月）',480],['paidEquivalentMonths','Full-payment-equivalent months','全額納付換算月数',480],['employeeMonths','Employees pension months','厚生年金加入月数',360],['employeeAnnualEstimate','Annual employee-only pension at 65 (JPY)','65歳時の厚生年金のみの年額（円）',900000,1],['claimAge','Pension claim age','年金受給開始年齢',65]]],...keys.map((k,i)=>[['Bank and cash','Unit trusts','Stocks and shares','Other liquid assets'][i],['預貯金・現金','投資信託','株式','その他流動資産'][i],[[k+'Balance','Current balance (JPY)','現在残高（円）',0,1],[k+'Saving','Monthly savings (JPY)','毎月積立額（円）',0,1],[k+'Rate','Annual return (%)','年間収益率（%）',i===0?1:4]]]),['Retirement sustainability','退職資金の持続性',[['monthlyExpense','Monthly expenses at retirement (JPY)','退職時の月間生活費（円）',200000,1],['otherIncome','Other monthly retirement income (JPY)','その他の月間退職後収入（円）',0,1],['inflation','Annual inflation (%)','年間物価上昇率（%）',2],['years','Retirement living period (years)','退職後の生活期間（年）',35]]]];
let lang='en',saved={},rows=[];try{const s=JSON.parse(localStorage.getItem(key)||'{}');lang=s.lang==='ja'?'ja':'en';saved=s.values||{}}catch{}
const tr=(a,b)=>lang==='en'?a:b,fmt=n=>new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY'}).format(n),fields=groups.flatMap(g=>g[2]),parse=s=>/^\d+(?:\.\d+)?$/.test(s.replaceAll(',','').trim())?Number(s.replaceAll(',','')):NaN;
function values(){return {...Object.fromEntries(fields.map(([id,e,j,d,m])=>[id,optionalAssets.has(id)&&$(id).value.trim()===''?0:RetireNumbers.read($(id))])),...readCare()}}
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,values:saved}))}catch{}}
function invalidate(){$('results').hidden=true;rows=[];$('error').textContent=''}
function render(){document.documentElement.lang=lang;$('language').textContent=tr('日本語','English');$('notice').textContent=tr('Inputs stay on this device. Illustrative only. FY2026 basic pension; modern birth cohorts only. Enter employee-only pension excluding basic pension. Tax and indexation excluded. Other income is constant from retirement. Independent review pending.','入力値は端末内に保存されます。試算は参考用です。2026年度の基礎年金、現行の標準的な生年月日区分のみ。基礎年金を除く厚生年金額を入力してください。税金、年金改定は対象外です。その他収入は退職時から一定と仮定します。独立レビュー未実施。');for(const [id,a,b] of [['calculate','Calculate','計算'],['reset','Reset Japan','日本の入力をリセット'],['wealthTitle','Projected retirement wealth','退職時の予想資産'],['forecast','Annual retirement forecast','年次資産予測'],['csv','Export CSV','CSV出力'],['excel','Export Excel','Excel出力']])$(id).textContent=tr(a,b);$('fields').replaceChildren();for(const [a,b,fs] of groups){const f=document.createElement('fieldset'),l=document.createElement('legend');l.textContent=tr(a,b);f.append(l);for(const [id,e,j,d,m] of fs){const label=document.createElement('label'),el=document.createElement('input');label.textContent=tr(e,j);el.id=id;el.required=true;el.type=m?'text':'number';el.step='any';el.value=m?String(saved[id]??d):saved[id]??d;if(m){el.inputMode='decimal';}if(m)RetireNumbers.attach(el);if(optionalAssets.has(id))RetireNumbers.optional(el);label.append(el);f.append(label)}$('fields').append(f)}renderCare($('fields'),saved,'jp',lang,'JPY');}
function calculate(){invalidate();try{const v=values(),assets=Object.fromEntries(keys.map(k=>[k,{balance:v[k+'Balance'],monthlySaving:v[k+'Saving'],annualReturn:v[k+'Rate']}])),x=retirement({...v,assets,pensionInput:v,healthcare:v.healthcareEnabled?v.healthcare:null});$('wealth').textContent=fmt(x.wealth.total);$('split').textContent=keys.map((k,i)=>tr(['Bank','Funds','Stocks','Other'][i],['預貯金','投資信託','株式','その他'][i])+': '+fmt(x.wealth.balances[k])).join(' · ');$('contributions').textContent=tr('Monthly pension: ','月額年金：')+fmt(x.pension.monthly);$('real').textContent=tr('Today’s purchasing power: ','現在の購買力：')+fmt(x.realWealth);$('bridge').textContent=tr('Pre-pension funding gap: ','年金開始前の資金不足：')+fmt(x.bridgeShortfall);$('results').hidden=false;$('accTitle').textContent=tr('Wealth accumulation','資産形成');
const FC=globalThis.RetireFinancialChart;
const oldChart=$('accChart');
let accumulationPanel=document.getElementById(
  'v24AccumulationChart'
);

if(!accumulationPanel){
  accumulationPanel=document.createElement('div');
  accumulationPanel.id='v24AccumulationChart';
  oldChart.after(accumulationPanel);
}

oldChart.hidden=true;
oldChart.style.display='none';
$('accLegend').textContent='';

const accumulationKeys=[
  'bank','unitTrust','shares','otherLiquid'
];

const accumulationLabels=[
  tr('Cash and bank','現金・預貯金'),
  tr('Unit trusts','投資信託'),
  tr('Stocks','株式'),
  tr('Other liquid assets','その他の流動資産')
];

FC.render(accumulationPanel,[
  {
    key:'total',
    label:tr('Total wealth','総資産'),
    points:x.wealth.rows.map(r=>[r.year,r.total])
  },
  ...accumulationKeys.map((key,i)=>({
    key,
    label:accumulationLabels[i],
    points:x.wealth.rows.map(r=>[
      r.year,r.balances[key]
    ])
  }))
],{
  currency:'JPY',
  baseYear:new Date().getFullYear(),
  title:tr('Projected retirement wealth','退職時の予測資産')
});
globalThis.RetireReturnGraph($('graph'),[[x.withReturn,tr('With returns','運用あり')],[x.withoutReturn,tr('Without returns','運用なし')]].map(([s,label])=>({label,points:s.rows.map(r=>[v.retire+r.year,r.total]),shortfall:s.firstShortfall===null?null:v.retire+s.firstShortfall/12})),{title:tr('Retirement funds (JPY)','退職資金（円）'),none:tr('No shortfall in period','期間内の不足なし'),shortfall:tr('First shortfall age','最初の資金不足年齢'),end:v.retire+v.years,calendar:{currency:'JPY',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});
globalThis.RetireIndividualAssetChart?.(
  $('graph'),
  x.withReturn.rows,
  {
    currency:'JPY',
    baseYear:new Date().getFullYear()+v.retire-v.age,
    lang:lang
  }
);
const carePanel=$('careComparison');carePanel.hidden=!v.healthcareEnabled;let baseline=null;if(v.healthcareEnabled){const c=careLabels('jp',lang);baseline=retirement({...v,assets,pensionInput:v,healthcare:{...v.healthcare,careCost:0,careBenefit:0}}).withReturn;globalThis.RetireReturnGraph($('careGraph'),[[x.withReturn,c[14]],[baseline,c[15]]].map(([z,label])=>({label,points:z.rows.map(y=>[v.retire+y.year,y.total]),shortfall:z.firstShortfall===null?null:v.retire+z.firstShortfall/12})),{title:c[16]+' (JPY)',none:tr('No shortfall','不足なし'),shortfall:tr('First shortfall age','最初の資金不足年齢'),end:v.retire+v.years,calendar:{currency:'JPY',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});}rows=[[tr('Age','年齢'),tr('Total','合計'),tr('Without returns','運用なし'),tr('Cumulative shortfall','累計不足額'),...keys.map((k,i)=>tr(['Bank','Funds','Stocks','Other'][i],['預貯金','投資信託','株式','その他'][i])),...(baseline?[careLabels('jp',lang)[15]+' (JPY)']:[])],...x.withReturn.rows.map((r,i)=>[v.retire+r.year,r.total,x.withoutReturn.rows[i].total,r.shortfall,...keys.map(k=>r.balances[k]),...(baseline?[baseline.rows[i].total]:[])].map(n=>Math.round(n*100)/100))];$('table').replaceChildren();for(const [i,row] of rows.entries()){const el=$('table').insertRow();for(const n of row){const cell=document.createElement(i?'td':'th');cell.textContent=typeof n==='number'?n.toLocaleString('ja-JP',{maximumFractionDigits:2}):n;el.append(cell)}}saved=v;persist()}catch{$('results').hidden=true;$('error').textContent=tr('Check ages, qualifying months and financial inputs.','年齢、加入期間、金額を確認してください。')}}
function download(data,type,ext){if(!rows.length)return;const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='RetireJP-forecast.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('form').onsubmit=e=>{e.preventDefault();calculate()};$('form').oninput=()=>{saved=values();persist();invalidate()};$('language').onclick=()=>{saved=values();lang=lang==='en'?'ja':'en';persist();render();calculate()};$('reset').onclick=()=>{saved={};try{localStorage.removeItem(key)}catch{}render();invalidate()};$('csv').onclick=()=>download(csvRows(rows),'text/csv','csv');$('excel').onclick=()=>download(workbook(rows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx');render();


/* V2.4 Automatic Calculation */
let v24CalculationTimer;

function v24ScheduleCalculation(){
  clearTimeout(v24CalculationTimer);

  v24CalculationTimer=setTimeout(()=>{
    const form=$('form');
    if(!form.checkValidity())return;
    calculate();
  },300);
}

$('form').addEventListener('input',e=>{
  if(!e.target.matches('input,select,textarea'))return;
  if(e.target.closest('[data-return-graph]'))return;
  if(e.target.type==='range'&&!e.target.id)return;
  v24ScheduleCalculation();
});

$('form').addEventListener('change',e=>{
  if(!e.target.matches('input,select,textarea'))return;
  if(e.target.closest('[data-return-graph]'))return;
  v24ScheduleCalculation();
});

$('form').addEventListener('submit',()=>{
  clearTimeout(v24CalculationTimer);
},true);

$('reset').addEventListener('click',()=>{
  clearTimeout(v24CalculationTimer);
  v24ScheduleCalculation();
});

$('language').addEventListener('click',()=>{
  clearTimeout(v24CalculationTimer);
},true);

v24ScheduleCalculation();
