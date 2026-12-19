const optionalAssets=new Set(["cash","cashAdd","cashRate","unitBalance","unitAdd","unitRate","sharesBalance","sharesAdd","sharesRate","invest","investAdd","investRate","other"]);
import {renderCare,readCare,careLabels} from '../shared/healthcare-ui.mjs';
import {pensionScenario,npsContribution} from './pension.mjs';
import {projectDC} from './wealth.mjs';
import {projectAssets} from '../shared/assets.mjs';
import {compareReturns} from './longevity.mjs';
import {workbook,csvRows} from '../philippines/xlsx.mjs';
const $=id=>document.getElementById(id),key='retireasia-kr-v1';
const groups=[
['Workplace DC retirement account','확정기여형(DC) 퇴직연금',[
['age','Current age','현재 나이',40],['retire','Retirement age','은퇴 나이',60],['balance','Current DC balance (KRW)','현재 DC 적립금 (원)',50000000,1],['wage','Annual wages (KRW)','연간 임금 (원)',48000000,1],['growth','Annual wage growth (%)','연간 임금 상승률 (%)',2],['laborRate','Annual account return (%)','연간 운용 수익률 (%)',3],['access','Assumed account access age','가정한 퇴직연금 인출 나이',60]]],
['National Pension (NPS)','국민연금',[
['birth','Birth year','출생 연도',1986],['coverage','Expected total coverage (months)','예상 총 가입 기간 (개월)',360],['estimate','Official estimated monthly pension (KRW)','공식 예상 월 연금액 (원)',1000000,1],['income','Current monthly insured income (KRW)','현재 월 기준소득 (원)',4000000,1]]],
['Cash and investments','현금 및 투자',[
['cash','Cash balance (KRW)','현금 잔액 (원)',30000000,1],['cashAdd','Monthly cash savings (KRW)','월 저축액 (원)',300000,1],['cashRate','Annual cash return (%)','연간 저축 수익률 (%)',2],['unitBalance','Unit trust balance (KRW)','펀드 잔액 (원)',0,1],['unitAdd','Monthly fund investment (KRW)','월 펀드 투자액 (원)',0,1],['unitRate','Annual fund return (%)','연간 펀드 수익률 (%)',5],['sharesBalance','Stocks and shares (KRW)','주식 잔액 (원)',0,1],['sharesAdd','Monthly stock investment (KRW)','월 주식 투자액 (원)',0,1],['sharesRate','Annual stock return (%)','연간 주식 수익률 (%)',5],['invest','Other liquid assets (KRW)','기타 유동자산 (원)',30000000,1],['investAdd','Monthly other asset savings (KRW)','월 기타 자산 저축액 (원)',300000,1],['investRate','Annual other asset return (%)','연간 기타 자산 수익률 (%)',5]]],
['Retirement sustainability','은퇴 자금 지속 가능성',[
['expense','Monthly retirement expenses (KRW)','은퇴 후 월 생활비 (원)',2500000,1],['other','Other monthly income (KRW)','기타 월 소득 (원)',0,1],['rate','Annual retirement return (%)','은퇴 후 연간 수익률 (%)',3],['inflation','Annual inflation (%)','연간 물가 상승률 (%)',2],['years','Retirement living period (years)','은퇴 생활 기간 (년)',35]]]];
let lang='en',saved={},rows=[];try{const s=JSON.parse(localStorage.getItem(key)||'{}');lang=s.lang==='ko'?'ko':'en';saved=s.values||{}}catch{}
const tr=(a,b)=>lang==='en'?a:b,fmt=n=>'₩'+n.toLocaleString('en-US',{maximumFractionDigits:0}),fields=groups.flatMap(g=>g[2]);
const parse=s=>/^\d+(?:\.\d+)?$/.test(s.replaceAll(',','').trim())?Number(s.replaceAll(',','')):NaN;
function values(){return {...Object.fromEntries(fields.map(([id,e,z,d,m])=>[id,optionalAssets.has(id)&&$(id).value.trim()===''?0:RetireNumbers.read($(id))])),...readCare()};}
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,values:saved}))}catch{}}
function invalidate(){$('results').hidden=true;rows=[];$('error').textContent='';}
function render(){document.documentElement.lang=lang;$('language').textContent=tr('한국어','English');$('notice').textContent=tr('No login required. Inputs stay on this device. Illustrative only, not professional advice. DC annual end-of-year contributions; access age is an assumption, not an eligibility determination. Enter your official NPS pension estimate. DB, IRP and tax rules excluded. Existing investments remain under other liquid assets; avoid double counting. Individual asset returns apply before retirement; a common return applies after retirement. Independent review pending.','로그인 없이 이용할 수 있으며 입력값은 기기에 저장됩니다. 참고용이며 전문적인 조언이 아닙니다. DC 부담금은 연말 납입으로 가정하며 인출 나이는 수급 자격을 의미하지 않습니다. 공식 국민연금 예상액을 입력하세요. DB, IRP 및 세금 규정은 제외됩니다. 기존 투자금은 기타 유동자산에 유지됩니다. 중복 계산하지 마세요. 은퇴 전에는 자산별 수익률, 은퇴 후에는 공통 수익률을 적용합니다. 독립 검토가 필요합니다.');for(const [id,a,b] of [['calculate','Calculate','계산'],['reset','Reset Korea','초기화'],['wealthTitle','Projected retirement wealth','예상 은퇴 자산'],['forecast','Annual retirement forecast','연도별 은퇴 자금 전망'],['csv','Export CSV','CSV 내보내기'],['excel','Export Excel','Excel 내보내기']])$(id).textContent=tr(a,b);$('fields').replaceChildren();for(const [a,b,fs] of groups){const f=document.createElement('fieldset'),l=document.createElement('legend');l.textContent=tr(a,b);f.append(l);for(const [id,e,z,d,m] of fs){const label=document.createElement('label'),el=document.createElement('input');label.textContent=tr(e,z);el.id=id;el.required=true;el.type=m?'text':'number';el.step='any';if(m){el.inputMode='decimal';el.value=String(saved[id]??d);}else el.value=saved[id]??d;if(m)RetireNumbers.attach(el);if(optionalAssets.has(id))RetireNumbers.optional(el);label.append(el);f.append(label)}$('fields').append(f)}renderCare($('fields'),saved,'kr',lang,'KRW');}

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

  const local=["총자산", "현금 및 예금", "투자 펀드", "주식", "기타 자산"];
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
      label:tr('Workplace DC','DC 적립금'),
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
    'Wealth accumulation','자산 적립'
  );

  FC.render(panel,series,{
    currency:'KRW',
    baseYear:new Date().getFullYear(),
    title:tr('Projected retirement wealth','자산 적립')
  });
}
function calculate(){invalidate();try{const v=values();if(![v.age,v.retire,v.access].every(Number.isInteger)||v.age<18||v.retire<v.age||v.retire>85)throw Error('age');const years=v.retire-v.age,m=projectDC({balance:v.balance,annualWages:v.wage,growth:v.growth,annualReturn:v.laborRate,years}),assets=projectAssets({years,assets:{bank:{balance:v.cash,monthlySaving:v.cashAdd,annualReturn:v.cashRate},unitTrust:{balance:v.unitBalance,monthlySaving:v.unitAdd,annualReturn:v.unitRate},shares:{balance:v.sharesBalance,monthlySaving:v.sharesAdd,annualReturn:v.sharesRate},otherLiquid:{balance:v.invest,monthlySaving:v.investAdd,annualReturn:v.investRate}}}),p=pensionScenario({birthYear:v.birth,coverageMonths:v.coverage,monthlyEstimate:v.estimate}),n=npsContribution({income:v.income}),a=assets.total,q=compareReturns({age:v.retire,years:v.years,accessible:a,workplaceBalance:m.balance,accessAge:v.access,claimAge:p.claimAge,pension:p.monthly,monthlyExpense:v.expense,otherIncome:v.other,annualReturn:v.rate,workplaceReturn:v.laborRate,inflation:v.inflation,healthcare:v.healthcareEnabled?v.healthcare:null});$('wealth').textContent=fmt(a+m.balance);$('split').textContent=tr('Accessible assets: ','사용 가능 자산: ')+fmt(a)+tr(' · DC account: ',' · DC 적립금: ')+fmt(m.balance)+' · '+tr('Bank / funds / stocks / other: ','예금 / 펀드 / 주식 / 기타: ')+Object.values(assets.balances).map(fmt).join(' / ');$('contributions').textContent=tr('Projected DC contributions: ','예상 DC 부담금: ')+fmt(m.contributions)+tr(' · 2026 monthly NPS employee contribution: ',' · 2026년 월 국민연금 본인 부담금: ')+fmt(n.member)+tr(' · Monthly NPS pension: ',' · 월 국민연금: ')+fmt(p.monthly)+tr(' from age ',' 수급 개시 나이: ')+p.claimAge;$('real').textContent=tr('Today’s purchasing power: ','현재 구매력 기준: ')+fmt((a+m.balance)/(1+v.inflation/100)**years);$('bridge').textContent=tr('Unmet spending before DC access: ','DC 인출 전 부족액: ')+fmt(q.withReturn.preAccessGap)+tr(' · Before NPS starts: ',' · 국민연금 개시 전 부족액: ')+fmt(q.withReturn.prePensionGap)+tr(' (overlapping periods; do not add).',' (중복 기간이므로 합산하지 마세요).');chart(m,assets);$('results').hidden=false;globalThis.RetireReturnGraph($('graph'),[[q.withReturn,tr('With returns','수익률 적용')],[q.withoutReturn,tr('Without returns','수익률 0%')]].map(([x,label])=>({label,points:x.rows.map(y=>[v.retire+y.year,y.accessible]),shortfall:x.firstShortfall===null?null:v.retire+x.firstShortfall/12})),{title:tr('Accessible retirement funds (KRW)','사용 가능 은퇴 자금 (원)'),none:tr('No shortfall in period','기간 내 부족액 없음'),shortfall:tr('First shortfall age','최초 자금 부족 나이'),end:v.retire+v.years,calendar:{currency:'KRW',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});
globalThis.RetireProportionalChart(
  $('graph'),q.withReturn.rows,assets.balances,
  {currency:'KRW',
    baseYear:new Date().getFullYear()+v.retire-v.age,
    lang}
);
const carePanel=$('careComparison');carePanel.hidden=!v.healthcareEnabled;let baseline=null;if(v.healthcareEnabled){const c=careLabels('kr',lang);baseline=compareReturns({...{age:v.retire,years:v.years,accessible:a,workplaceBalance:m.balance,accessAge:v.access,claimAge:p.claimAge,pension:p.monthly,monthlyExpense:v.expense,otherIncome:v.other,annualReturn:v.rate,workplaceReturn:v.laborRate,inflation:v.inflation,healthcare:v.healthcareEnabled?v.healthcare:null},healthcare:{...v.healthcare,careCost:0,careBenefit:0}}).withReturn;globalThis.RetireReturnGraph($('careGraph'),[[q.withReturn,c[14]],[baseline,c[15]]].map(([x,label])=>({label,points:x.rows.map(y=>[v.retire+y.year,y.accessible]),shortfall:x.firstShortfall===null?null:v.retire+x.firstShortfall/12})),{title:c[16]+' (KRW)',none:tr('No shortfall','부족액 없음'),shortfall:tr('First shortfall age','최초 자금 부족 나이'),end:v.retire+v.years,calendar:{currency:'KRW',origin:v.retire,baseYear:new Date().getFullYear()+v.retire-v.age}});}rows=[[tr('Age','나이'),tr('Accessible','사용 가능 자금'),tr('Locked DC','인출 전 DC'),tr('Cumulative shortfall','누적 부족액'),tr('Without returns','수익률 0%'),tr('Cumulative pension','누적 연금'),tr('Total wealth','총자산'),...(baseline?[careLabels('kr',lang)[15]+' (KRW)']:[])],...q.withReturn.rows.map((x,n)=>[v.retire+x.year,x.accessible,x.locked,x.shortfall,q.withoutReturn.rows[n].accessible,x.pensionReceived,x.balance,...(baseline?[baseline.rows[n].accessible]:[])].map(z=>Math.round(z*100)/100))];$('table').replaceChildren();for(const [n,row] of rows.entries()){const el=$('table').insertRow();for(const x of row){const cell=document.createElement(n?'td':'th');cell.textContent=typeof x==='number'?x.toLocaleString('ko-KR',{maximumFractionDigits:2}):x;el.append(cell)}}saved=v;persist()}catch{$('error').textContent=tr('Check ages, coverage and financial inputs. DC access age must be at least 55.','나이, 가입 기간 및 금융 입력값을 확인하세요. DC 인출 가정 나이는 55세 이상이어야 합니다.')}}
function download(data,type,ext){if(!rows.length)return;const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download='RetireKR-forecast.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('form').addEventListener('submit',e=>{e.preventDefault();calculate()});$('form').addEventListener('input',()=>{saved=values();persist();invalidate()});$('language').onclick=()=>{saved=values();lang=lang==='en'?'ko':'en';persist();render();calculate()};$('reset').onclick=()=>{saved={};try{localStorage.removeItem(key)}catch{}render();invalidate()};$('csv').onclick=()=>download(csvRows(rows),'text/csv','csv');$('excel').onclick=()=>download(workbook(rows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','xlsx');render();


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
