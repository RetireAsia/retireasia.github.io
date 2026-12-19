const optionalAssets=new Set(["cash","cashAdd","cashRate","unitBalance","unitAdd","unitRate","sharesBalance","sharesAdd","sharesRate","invest","investAdd","investRate","other"]);
import {renderCare,readCare,careLabels} from '../shared/healthcare-ui.mjs';
import {projectMPF} from './mpf.mjs';
import {projectAssets} from '../shared/assets.mjs';
import {compareReturns} from './longevity.mjs';
import {workbook,csvRows} from '../philippines/xlsx.mjs';
const $=id=>document.getElementById(id),key='retireasia-hk-v1';
const money=new Set(['mpf','income','voluntary','cash','cashAdd','invest','investAdd','unitBalance','unitAdd','sharesBalance','sharesAdd','expense','other']);
const groups=[['MPF accumulation','強積金累積',[
['age','Current age','現時年齡',40],['retire','Retirement age','退休年齡',65],['type','Employment type','就業類別','employee'],['mpf','Current MPF balance (HKD)','現有強積金結餘（港元）',300000],['income','Monthly relevant income (HKD)','每月有關入息（港元）',25000],['voluntary','Monthly voluntary contribution (HKD)','每月自願性供款（港元）',0],['growth','Annual income growth (%)','每年入息增長（%）',3],['mpfRate','Annual net MPF return (%)','強積金每年淨回報（%）',4]]],
['Accessible savings and investments','可動用儲蓄及投資',[['cash','Cash balance (HKD)','現金結餘（港元）',200000],['cashAdd','Monthly cash savings (HKD)','每月現金儲蓄（港元）',2000],['cashRate','Annual cash return (%)','現金年回報（%）',2],['unitBalance','Unit trust balance (HKD)','單位信託基金結餘（港元）',0],['unitAdd','Monthly unit trust savings (HKD)','每月基金投資（港元）',0],['unitRate','Annual unit trust return (%)','基金每年回報（%）',5],['sharesBalance','Stocks and shares balance (HKD)','股票結餘（港元）',0],['sharesAdd','Monthly stock investment (HKD)','每月股票投資（港元）',0],['sharesRate','Annual stock return (%)','股票每年回報（%）',5],['invest','Other liquid assets (HKD)','其他流動資產（港元）',200000],['investAdd','Monthly other liquid asset savings (HKD)','每月其他流動資產儲蓄（港元）',2000],['investRate','Annual other liquid asset return (%)','其他流動資產每年回報（%）',5]]],
['Retirement sustainability','退休資金可持續性',[['early','MPF access scenario','強積金提取情境','standard'],['expense','Monthly expenses at retirement (HKD)','退休時每月開支（港元）',20000],['other','Other monthly income (HKD)','其他每月收入（港元）',0],['rate','Annual net retirement return (%)','退休後每年淨回報（%）',3],['inflation','Annual expense inflation (%)','每年開支通脹（%）',2],['years','Retirement living period (years)','退休生活年期（年）',35]]]];
let lang='en',saved={},rows=[];try{const s=JSON.parse(localStorage.getItem(key)||'{}');lang=s.lang==='zh-Hant'?'zh-Hant':'en';saved=s.values||{}}catch{}
const tr=(a,b)=>lang==='en'?a:b,fmt=n=>new Intl.NumberFormat('en-HK',{style:'currency',currency:'HKD',maximumFractionDigits:0}).format(n);
function values(){return {...Object.fromEntries(groups.flatMap(g=>g[2]).map(([id])=>[id,['type','early'].includes(id)?$(id).value:optionalAssets.has(id)&&$(id).value.trim()===''?0:RetireNumbers.read($(id))])),...readCare()};}
function parseMoney(s){return /^\d+(?:\.\d+)?$/.test(s.replaceAll(',','').trim())?Number(s.replaceAll(',','')):NaN;}
function drawAccum(m,assets){
  const FC=globalThis.RetireFinancialChart;
  const old=$('accChart');
  const id='v24AccumulationChart';
  let panel=document.getElementById(id);

  if(!panel){
    panel=document.createElement('div');
    panel.id=id;
    old.after(panel);
  }

  old.hidden=true;
  old.style.display='none';
  $('accLegend').textContent='';

  const local=["總資產", "現金及存款", "基金", "股票", "其他資產"];
  const english=[
    'Total wealth','Cash and bank',
    'Unit trusts','Stocks','Other liquid assets'
  ];

  const labels=english.map((x,i)=>tr(x,local[i]));
  const keys=['bank','unitTrust','shares','otherLiquid'];

  const series=[
    {
      key:'total',
      label:labels[0],
      points:assets.rows.map((r,i)=>[
        r.year,r.total+m.rows[i].balance
      ])
    },
    {
      key:'statutory',
      label:tr('MPF','強積金'),
      points:m.rows.map((r,i)=>[assets.rows[i].year,r.balance])
    },
    ...keys.map((key,i)=>({
      key,
      label:labels[i+1],
      points:assets.rows.map(r=>[
        r.year,r.balances[key]
      ])
    }))
  ];

  $('accTitle').textContent=tr(
    'Wealth accumulation','資產累積'
  );

  FC.render(panel,series,{
    currency:'HKD',
    baseYear:new Date().getFullYear(),
    title:tr('Projected retirement wealth','資產累積')
  });
}
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,values:saved}))}catch{}}
function invalidate(){$('results').hidden=true;rows=[];$('error').textContent='';}
function render(){document.documentElement.lang=lang;$('language').textContent=tr('繁體中文','English');$('notice').textContent=tr('No login required. Financial inputs stay on this device. Illustrative projections only, not professional advice. Standard MPF access at 65 by default; eligible early retirement is optional. Other special withdrawals and contribution holidays excluded. Existing investment values are retained under other liquid assets; avoid double counting. Individual asset returns apply before retirement; the common retirement return applies after retirement. Independent review pending.','毋須登入。財務輸入僅儲存在本裝置。結果僅供參考，並非專業意見。預設65歲可提取強積金，可選擇符合資格的提早退休情境。不包括其他特殊提取及供款假期。原有投資金額保留於其他流動資產，請勿重複計算。各資產回報適用於退休前，退休後使用統一回報率。尚待獨立審核。');for(const [id,a,b] of [['calculate','Calculate','計算'],['reset','Reset Hong Kong','重設香港'],['wealthTitle','Projected retirement wealth','預計退休資產'],['forecast','Annual retirement forecast','每年退休預測'],['csv','Export CSV','匯出 CSV'],['excel','Export Excel','匯出 Excel']])$(id).textContent=tr(a,b);$('fields').replaceChildren();for(const [a,b,fields] of groups){const fs=document.createElement('fieldset'),lg=document.createElement('legend');lg.textContent=tr(a,b);fs.append(lg);for(const [id,e,z,d] of fields){const l=document.createElement('label');l.textContent=tr(e,z);const el=document.createElement(['type','early'].includes(id)?'select':'input');el.id=id;if(id==='type'){for(const [v,t] of [['employee',tr('Employee','僱員')],['self',tr('Self-employed','自僱人士')]])el.add(new Option(t,v));}else if(id==='early'){for(const [v,t] of [['standard',tr('Standard age 65','一般65歲')],['eligible',tr('Assume eligible early retirement at 60: all work ceased, no intention to resume, statutory declaration required','假設符合60歲提早退休資格：停止所有受僱及自僱工作、無意復工，並須作法定聲明')]])el.add(new Option(t,v));}else if(money.has(id)){el.type='text';el.inputMode='decimal';el.required=true;}else{el.type='number';el.step='any';el.required=true;}el.value=money.has(id)?String(saved[id]??d):saved[id]??d;if(money.has(id))RetireNumbers.attach(el);if(optionalAssets.has(id))RetireNumbers.optional(el);l.append(el);fs.append(l)}$('fields').append(fs)}renderCare($('fields'),saved,'hk',lang,'HKD');}
function calculate(){invalidate();try{const v=values();if(!Number.isInteger(v.age)||!Number.isInteger(v.retire)||v.age<18||v.age>65||v.retire<v.age||v.retire>65)throw Error('age');const years=v.retire-v.age;const m=projectMPF({balance:v.mpf,income:v.income,type:v.type,voluntary:v.voluntary,annualReturn:v.mpfRate,annualIncomeGrowth:v.growth,years});const p=projectAssets({years,assets:{bank:{balance:v.cash,monthlySaving:v.cashAdd,annualReturn:v.cashRate},unitTrust:{balance:v.unitBalance,monthlySaving:v.unitAdd,annualReturn:v.unitRate},shares:{balance:v.sharesBalance,monthlySaving:v.sharesAdd,annualReturn:v.sharesRate},otherLiquid:{balance:v.invest,monthlySaving:v.investAdd,annualReturn:v.investRate}}});const a=p.total;const q=compareReturns({age:v.retire,years:v.years,accessible:a,mpf:m.balance,monthlyExpense:v.expense,monthlyIncome:v.other,annualReturn:v.rate,mpfReturn:v.mpfRate,inflation:v.inflation,earlyRetirementEligible:v.early==='eligible',healthcare:v.healthcareEnabled?v.healthcare:null});$('wealth').textContent=fmt(a+m.balance);$('split').textContent=tr('Accessible savings and investments: ','可動用儲蓄及投資：')+fmt(a)+' · MPF: '+fmt(m.balance)+' · '+tr('Bank / funds / stocks / other: ','銀行／基金／股票／其他：')+Object.values(p.balances).map(fmt).join(' / ');$('bridge').textContent=tr('Assumed MPF access age: ','假設強積金提取年齡：')+q.withReturn.accessAge+' · '+tr('Cumulative unmet spending before access: ','提取前累計未能支付的開支：')+fmt(q.withReturn.bridgeShortfall)+'. '+tr('Approval and processing delays not modelled.','未計及審批及處理時間。');$('contributions').textContent=tr('Projected contributions — member: ','預計供款 — 成員：')+fmt(m.member)+tr(' · employer: ',' · 僱主：')+fmt(m.employer)+tr(' · voluntary: ',' · 自願性：')+fmt(m.voluntary);$('real').textContent=tr('Retirement wealth in today’s purchasing power (assuming same inflation before retirement): ','按現時購買力計算的退休資產（假設退休前通脹率相同）：')+fmt((a+m.balance)/(1+v.inflation/100)**years);drawAccum(m,p);$('results').hidden=false;const series=[[q.withReturn,tr('With returns','有回報')],[q.withoutReturn,tr('Without returns','無回報')]].map(([s,label])=>({label,points:s.rows.map(x=>[v.retire+x.year,x.accessible]),shortfall:s.firstShortfall===null?null:v.retire+s.firstShortfall/12}));globalThis.RetireReturnGraph($('graph'),series,{title:tr('Accessible retirement funds (HKD)','可動用退休資金（港元）'),none:tr('No shortfall in period','期內沒有資金不足'),shortfall:tr('First shortfall age','首次資金不足年齡'),end:v.retire+v.years,calendar:{currency:'HKD',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});
globalThis.RetireProportionalChart(
  $('graph'),q.withReturn.rows,p.balances,
  {currency:'HKD',
    baseYear:new Date().getFullYear()+v.retire-v.age,
    lang}
);
const carePanel=$('careComparison');carePanel.hidden=!v.healthcareEnabled;let baseline=null;if(v.healthcareEnabled){const c=careLabels('hk',lang);baseline=compareReturns({...{age:v.retire,years:v.years,accessible:a,mpf:m.balance,monthlyExpense:v.expense,monthlyIncome:v.other,annualReturn:v.rate,mpfReturn:v.mpfRate,inflation:v.inflation,earlyRetirementEligible:v.early==='eligible',healthcare:v.healthcareEnabled?v.healthcare:null},healthcare:{...v.healthcare,careCost:0,careBenefit:0}}).withReturn;globalThis.RetireReturnGraph($('careGraph'),[[q.withReturn,c[14]],[baseline,c[15]]].map(([x,label])=>({label,points:x.rows.map(y=>[v.retire+y.year,y.accessible]),shortfall:x.firstShortfall===null?null:v.retire+x.firstShortfall/12})),{title:c[16]+' (HKD)',none:tr('No shortfall','無資金不足'),shortfall:tr('First shortfall age','首次資金不足年齡'),end:v.retire+v.years,calendar:{currency:'HKD',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});}rows=[[tr('Age','年齡'),tr('Accessible','可動用'),tr('Locked MPF','未可提取強積金'),tr('Cumulative shortfall','累計資金不足'),tr('Accessible without returns','無回報可動用資金'),tr('Total wealth','總資產'),tr('Real wealth at retirement prices','按退休時物價計算的資產'),...(baseline?[careLabels('hk',lang)[15]+' (HKD)']:[])],...q.withReturn.rows.map((x,n)=>[v.retire+x.year,x.accessible,x.locked,x.shortfall,q.withoutReturn.rows[n].accessible,x.balance,x.balance/(1+v.inflation/100)**x.year,...(baseline?[baseline.rows[n].accessible]:[])].map(z=>Math.round(z*100)/100))];$('table').replaceChildren();for(const [n,row] of rows.entries()){const el=$('table').insertRow();for(const x of row){const cell=document.createElement(n?'td':'th');cell.textContent=typeof x==='number'?x.toLocaleString('en-HK',{maximumFractionDigits:2}):x;el.append(cell)}}saved=v;persist();}catch{$('error').textContent=tr('Check inputs: age 18–65, retirement age at or after current age, valid amounts and rates.','請檢查輸入：年齡18至65歲、退休年齡不低於現時年齡，以及有效金額及回報率。');}}
function download(data,type,ext){if(!rows.length)return;const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download='RetireHK-forecast.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('form').addEventListener('submit',e=>{e.preventDefault();calculate()});$('form').addEventListener('input',()=>{saved=values();persist();invalidate()});$('language').onclick=()=>{saved=values();lang=lang==='en'?'zh-Hant':'en';persist();render();calculate()};$('reset').onclick=()=>{saved={};try{localStorage.removeItem(key)}catch{}render();invalidate()};$('csv').onclick=()=>download(csvRows(rows),'text/csv','csv');$('excel').onclick=()=>download(workbook(rows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx');render();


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
