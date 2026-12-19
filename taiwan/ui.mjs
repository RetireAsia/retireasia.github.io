const optionalAssets=new Set(["cash","cashAdd","cashRate","unitBalance","unitAdd","unitRate","sharesBalance","sharesAdd","sharesRate","invest","investAdd","investRate","other"]);
import {insurancePension} from './pension.mjs';
import {projectLabor} from './wealth.mjs';
import {projectAssets} from '../shared/assets.mjs';
import {compareReturns} from './longevity.mjs';
import {workbook,csvRows} from '../philippines/xlsx.mjs';
const $=id=>document.getElementById(id),key='retireasia-tw-v1';
const groups=[
['Labour Pension account','勞工退休金個人專戶',[
['age','Current age','目前年齡',40],['retire','Retirement age','退休年齡',60],['balance','Current account balance (TWD)','目前專戶餘額（元）',500000,1],['wage','Monthly contribution wage (TWD)','每月提繳工資（元）',40000,1],['employer','Employer contribution (%)','雇主提繳率（%）',6],['voluntary','Voluntary contribution (%)','自願提繳率（%）',0],['growth','Annual wage growth (%)','年工資成長率（%）',2],['laborRate','Annual account return (%)','專戶年報酬率（%）',3]]],
['Labour Insurance old-age pension','勞保老年年金',[
['birth','Birth year (Gregorian)','出生年（西元）',1986],['salary','Highest 60-month average insured salary (TWD)','最高60個月平均月投保薪資（元）',40000,1],['coverage','Expected total insurance coverage (months)','預計總投保年資（月）',360],['claim','Pension claiming age','年金請領年齡',65]]],
['Cash and investments','現金及投資',[
['cash','Cash balance (TWD)','現金餘額（元）',300000,1],['cashAdd','Monthly cash savings (TWD)','每月現金儲蓄（元）',3000,1],['cashRate','Annual cash return (%)','現金年報酬率（%）',1],['unitBalance','Unit trust balance (TWD)','基金餘額（元）',0,1],['unitAdd','Monthly unit trust investment (TWD)','每月基金投資（元）',0,1],['unitRate','Annual unit trust return (%)','基金年報酬率（%）',5],['sharesBalance','Stocks and shares (TWD)','股票餘額（元）',0,1],['sharesAdd','Monthly stock investment (TWD)','每月股票投資（元）',0,1],['sharesRate','Annual stock return (%)','股票年報酬率（%）',5],['invest','Other liquid assets (TWD)','其他流動資產（元）',300000,1],['investAdd','Monthly other asset savings (TWD)','每月其他資產儲蓄（元）',3000,1],['investRate','Annual other asset return (%)','其他資產年報酬率（%）',5]]],
['Retirement sustainability','退休資金續航力',[
['expense','Monthly expenses at retirement (TWD)','退休時每月支出（元）',30000,1],['other','Other monthly income (TWD)','其他每月收入（元）',0,1],['rate','Annual retirement return (%)','退休後年報酬率（%）',3],['inflation','Annual inflation (%)','年通膨率（%）',2],['years','Retirement living period (years)','退休生活年數',35]]]];
const healthcareFields=[['medical','Monthly NHI and out-of-pocket medical expenses (TWD)','每月健保及自費醫療（元）',0,1],['medicalPremium','Monthly private medical insurance premium (TWD)','每月商業醫療保險費（元）',0,1],['medicalPremiumEnd','Medical premium ends at age','醫療保險保費繳至年齡（不含）',85],['ltcPremium','Monthly long-term care insurance premium (TWD)','每月長照保險費（元）',0,1],['ltcPremiumEnd','Long-term care premium ends at age','長照保險保費繳至年齡（不含）',85],['medicalInflation','Annual medical cost inflation (%)','醫療費用年通膨率（%）',2],['careStart','Care starts at age','開始需要照護的年齡',80],['careEnd','Care ends at age (exclusive)','照護結束年齡（不含）',85],['careCost','Monthly additional caregiver / care cost (TWD)','每月額外看護／長照費用（元）',0,1],['careBenefit','Monthly expected care benefits and subsidies (TWD)','每月預估長照給付及補助（元）',0,1],['careInflation','Annual care cost inflation (%)','長照費用年通膨率（%）',2]];
let lang='en',saved={},rows=[];try{const s=JSON.parse(localStorage.getItem(key)||'{}');lang=s.lang==='zh-Hant'?'zh-Hant':'en';saved=s.values||{}}catch{}
const tr=(a,b)=>lang==='en'?a:b,fmt=n=>'NT$'+n.toLocaleString('en-US',{maximumFractionDigits:0}),fields=groups.flatMap(g=>g[2]);
const parse=s=>/^\d+(?:\.\d+)?$/.test(s.replaceAll(',','').trim())?Number(s.replaceAll(',','')):NaN;
function values(){return {...Object.fromEntries([...fields,...healthcareFields].map(([id,e,z,d,m])=>[id,optionalAssets.has(id)&&$(id).value.trim()===''?0:healthcareFields.some(f=>f[0]===id)&&!$(id).required&&$(id).value.trim()===''?(healthcareFields.find(f=>f[0]===id)[3]===0?0:healthcareFields.find(f=>f[0]===id)[3]):RetireNumbers.read($(id))])),healthcareEnabled:$('healthcareEnabled').checked};}
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,values:saved}))}catch{}}
function invalidate(){$('results').hidden=true;rows=[];$('error').textContent='';}
function render(){document.documentElement.lang=lang;$('language').textContent=tr('繁體中文','English');$('notice').textContent=tr('No login required. Inputs stay on this device. Illustrative only, not professional advice. Standard new-system employee scenario; account lump sum assumed at 60 or later. Enter official contribution wage and insured salary separately. Existing investment values remain under other liquid assets; avoid double counting. Individual asset returns apply before retirement; common retirement return applies after retirement. Independent review pending.','無須登入。輸入資料僅儲存於本裝置。試算僅供參考，非專業建議。以勞退新制受僱勞工為例，假設60歲或之後一次請領。請分別輸入官方提繳工資與投保薪資。原有投資金額保留於其他流動資產，請勿重複計算。退休前採個別資產報酬率，退休後採統一報酬率。尚待獨立審核。');for(const [id,a,b] of [['calculate','Calculate','試算'],['reset','Reset Taiwan','重設台灣'],['wealthTitle','Projected retirement wealth','預估退休資產'],['forecast','Annual retirement forecast','逐年退休資金預測'],['csv','Export CSV','匯出 CSV'],['excel','Export Excel','匯出 Excel']])$(id).textContent=tr(a,b);$('fields').replaceChildren();for(const [a,b,fs] of groups){const f=document.createElement('fieldset'),l=document.createElement('legend');l.textContent=tr(a,b);f.append(l);for(const [id,e,z,d,m] of fs){const label=document.createElement('label'),el=document.createElement('input');label.textContent=tr(e,z);el.id=id;el.required=true;el.type=m?'text':'number';el.step='any';if(m){el.inputMode='decimal';el.value=String(saved[id]??d);}else el.value=saved[id]??d;if(m)RetireNumbers.attach(el);if(optionalAssets.has(id))RetireNumbers.optional(el);label.append(el);f.append(label)}$('fields').append(f)}renderHealthcare();}
function renderHealthcare(){
 const details=$('healthcare'),enabled=$('healthcareEnabled'),content=$('healthcareFields');$('healthcareTitle').textContent=tr('Healthcare, insurance & long-term care (optional)','醫療、保險與長期照護支出（選填）');$('healthcareLabel').textContent=tr('Include additional healthcare expenses','納入額外醫療與照護支出');$('healthcareHelp').textContent=tr('Enter only expenses not already included in basic monthly spending. Amounts are at retirement; premiums and expected benefits are fixed nominal amounts, medical and care costs grow at their own rates. Care ends before the selected end age; benefits are capped at care costs. No subsidy or insurance eligibility is assumed.','僅填寫尚未納入基本每月支出的費用。金額以退休時為基準；保費及預估給付為固定名目金額，醫療與照護費用依各自通膨率成長。照護至指定結束年齡前，給付不超過照護費用。不預設任何補助或保險資格。');enabled.checked=saved.healthcareEnabled===true;details.open=enabled.checked;content.replaceChildren();for(const [id,e,z,d,m] of healthcareFields){const label=document.createElement('label'),el=document.createElement('input');label.textContent=tr(e,z);el.id=id;el.type=m?'text':'number';el.step='any';if(m){el.inputMode='decimal';el.value=String(saved[id]??d);}else el.value=saved[id]??d;if(m){RetireNumbers.attach(el);RetireNumbers.optional(el);}label.append(el);content.append(label);}const needed=id=>{const deps={medicalPremiumEnd:'medicalPremium',ltcPremiumEnd:'ltcPremium',medicalInflation:'medical',careStart:'careCost',careEnd:'careCost',careInflation:'careCost'};return !!deps[id]&&RetireNumbers.read($(deps[id]))>0;};const sync=()=>{content.hidden=!enabled.checked;for(const el of content.querySelectorAll('input')){el.disabled=!enabled.checked;el.required=enabled.checked&&needed(el.id);}};enabled.onchange=sync;content.oninput=sync;sync();
}

function chart(m,assets){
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
      label:tr('Labour Pension','勞退專戶'),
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
    currency:'TWD',
    baseYear:new Date().getFullYear(),
    title:tr('Projected retirement wealth','資產累積')
  });
}
function calculate(){invalidate();try{const v=values();if(![v.age,v.retire,v.claim].every(Number.isInteger)||v.age<18||v.retire<v.age||v.retire>85||v.claim<v.retire||v.claim>100)throw Error('age');const years=v.retire-v.age,m=projectLabor({balance:v.balance,wage:v.wage,employerRate:v.employer,voluntaryRate:v.voluntary,growth:v.growth,annualReturn:v.laborRate,years}),assets=projectAssets({years,assets:{bank:{balance:v.cash,monthlySaving:v.cashAdd,annualReturn:v.cashRate},unitTrust:{balance:v.unitBalance,monthlySaving:v.unitAdd,annualReturn:v.unitRate},shares:{balance:v.sharesBalance,monthlySaving:v.sharesAdd,annualReturn:v.sharesRate},otherLiquid:{balance:v.invest,monthlySaving:v.investAdd,annualReturn:v.investRate}}}),p=insurancePension({insuredSalary:v.salary,coverageMonths:v.coverage,birthYear:v.birth,claimAgeMonths:v.claim*12}),a=assets.total,q=compareReturns({age:v.retire,years:v.years,accessible:a,laborBalance:m.balance,claimAge:v.claim,pension:p.monthly,monthlyExpense:v.expense,otherIncome:v.other,annualReturn:v.rate,laborReturn:v.laborRate,inflation:v.inflation,healthcare:v.healthcareEnabled?Object.fromEntries(healthcareFields.map(([id])=>[id,v[id]])):null});$('wealth').textContent=fmt(a+m.balance);$('split').textContent=tr('Accessible assets: ','可動用資產：')+fmt(a)+' · '+tr('Labour Pension: ','勞退專戶：')+fmt(m.balance)+' · '+tr('Bank / funds / stocks / other: ','銀行／基金／股票／其他：')+Object.values(assets.balances).map(fmt).join(' / ');$('contributions').textContent=tr('Employer contributions: ','雇主提繳：')+fmt(m.employer)+' · '+tr('Voluntary contributions: ','自願提繳：')+fmt(m.employee)+' · '+tr('Estimated monthly insurance pension: ','預估每月勞保年金：')+fmt(p.monthly)+(p.eligible?'':tr(' (not eligible in this model)','（本模型不符合資格）'));$('real').textContent=tr('Today’s purchasing power (same inflation before retirement): ','以目前購買力計算（假設退休前通膨率相同）：')+fmt((a+m.balance)/(1+v.inflation/100)**years);$('bridge').textContent=tr('Unmet spending before account access: ','勞退請領前未能支付支出：')+fmt(q.withReturn.preAccountGap)+' · '+tr('Before pension starts: ','年金開始前：')+fmt(q.withReturn.prePensionGap)+tr(' (overlapping periods; do not add).','（期間可能重疊，不可相加）。');chart(m,assets);$('results').hidden=false;globalThis.RetireReturnGraph($('graph'),[[q.withReturn,tr('With returns','有報酬')],[q.withoutReturn,tr('Without returns','無報酬')]].map(([x,label])=>({label,points:x.rows.map(y=>[v.retire+y.year,y.accessible]),shortfall:x.firstShortfall===null?null:v.retire+x.firstShortfall/12})),{title:tr('Accessible retirement funds (TWD)','可動用退休資金（元）'),none:tr('No shortfall in period','期間無資金不足'),shortfall:tr('First shortfall age','首次資金不足年齡'),end:v.retire+v.years,calendar:{currency:'TWD',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});
globalThis.RetireProportionalChart(
  $('graph'),q.withReturn.rows,assets.balances,
  {currency:'TWD',
    baseYear:new Date().getFullYear()+v.retire-v.age,
    lang}
);
const carePanel=$('careComparison');carePanel.hidden=!v.healthcareEnabled;if(v.healthcareEnabled){const h=Object.fromEntries(healthcareFields.map(([id])=>[id,v[id]]));const baseline=compareReturns({age:v.retire,years:v.years,accessible:a,laborBalance:m.balance,claimAge:v.claim,pension:p.monthly,monthlyExpense:v.expense,otherIncome:v.other,annualReturn:v.rate,laborReturn:v.laborRate,inflation:v.inflation,healthcare:{...h,careCost:0,careBenefit:0}}).withReturn;globalThis.RetireReturnGraph($('careGraph'),[[q.withReturn,tr('With additional care','含額外長照')],[baseline,tr('Without additional care','不含額外長照')]].map(([x,label])=>({label,points:x.rows.map(y=>[v.retire+y.year,y.accessible]),shortfall:x.firstShortfall===null?null:v.retire+x.firstShortfall/12})),{title:tr('Long-term care scenario (TWD)','長期照護情境（元）'),none:tr('No shortfall in period','期間無資金不足'),shortfall:tr('First shortfall age','首次資金不足年齡'),end:v.retire+v.years,calendar:{currency:'TWD',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});const last=q.withReturn.rows.at(-1);$('careSummary').textContent=tr('Cumulative medical and premiums / gross care / care benefits: ','累計醫療及保費／照護總費用／長照給付：')+[last.healthcarePaid,last.carePaid,last.careBenefits].map(fmt).join(' / ');}rows=[[tr('Age','年齡'),tr('Accessible','可動用資金'),tr('Locked account','未請領專戶'),tr('Cumulative shortfall','累計資金不足'),tr('Without returns','無報酬可動用資金'),tr('Cumulative pension','累計年金'),tr('Total wealth','總資產'),...(v.healthcareEnabled?[tr('Cumulative medical and premiums','累計醫療及保費'),tr('Cumulative gross care','累計照護總費用'),tr('Cumulative care benefits','累計長照給付')]:[])],...q.withReturn.rows.map((x,n)=>[v.retire+x.year,x.accessible,x.locked,x.shortfall,q.withoutReturn.rows[n].accessible,x.pensionReceived,x.balance,...(v.healthcareEnabled?[x.healthcarePaid,x.carePaid,x.careBenefits]:[])].map(z=>Math.round(z*100)/100))];$('table').replaceChildren();for(const [n,row] of rows.entries()){const el=$('table').insertRow();for(const x of row){const cell=document.createElement(n?'td':'th');cell.textContent=typeof x==='number'?x.toLocaleString('en-US',{maximumFractionDigits:2}):x;el.append(cell)}}saved=v;persist()}catch{$('error').textContent=tr('Check ages, contribution rates, coverage and financial inputs. Claim age must be at or after retirement.','請檢查年齡、提繳率、投保年資及財務輸入。請領年齡不得早於退休年齡。')}}
function download(data,type,ext){if(!rows.length)return;const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='RetireTW-forecast.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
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
