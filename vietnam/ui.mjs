const optionalAssets=new Set(["cash","cashAdd","cashRate","invest","investAdd","investRate","fee","unitBalance","unitAdd","unitRate","shareBalance","shareAdd","shareRate","other"]);
import {renderCare,readCare,careLabels} from '../shared/healthcare-ui.mjs';
import {estimatePension} from './pension.mjs';
import {projectWealth} from './wealth.mjs';
import {retirementLongevity} from './longevity.mjs';
import {workbook,csvRows} from '../philippines/xlsx.mjs';
const $=id=>document.getElementById(id), key='retireasia-vn-v1';
const groups=[
['Pension / BHXH','Lương hưu / BHXH',[
['sex','Sex','Giới tính','male'],['years','Contribution years','Số năm đóng',25],['earnings','Average insured monthly earnings (VND)','Mức bình quân tiền lương đóng BHXH (VND)',15000000],['retirementYear','Retirement year','Năm nghỉ hưu',2040],['age','Retirement age (months)','Tuổi nghỉ hưu (tháng)',744],['horizon','Years until retirement','Số năm đến khi nghỉ hưu',14]]],
['Cash savings','Tiền tiết kiệm',[['cash','Balance (VND)','Số dư (VND)',100000000],['cashAdd','Annual addition at year-end (VND)','Tiết kiệm vào cuối mỗi năm (VND)',24000000],['cashRate','Annual return (%)','Lãi suất năm (%)',4]]],
['Other liquid investments','Đầu tư thanh khoản khác',[['invest','Balance (VND)','Số dư (VND)',100000000],['investAdd','Annual addition at year-end (VND)','Đầu tư vào cuối mỗi năm (VND)',24000000],['investRate','Annual return (%)','Lợi suất năm (%)',6],['fee','Annual fee (%)','Phí năm (%)',1],['inflation','Inflation (%)','Lạm phát (%)',3]]],
['Unit trusts / mutual funds','Quỹ đầu tư',[['unitBalance','Balance (VND)','Số dư (VND)',0],['unitAdd','Annual addition at year-end (VND)','Đầu tư vào cuối mỗi năm (VND)',0],['unitRate','Annual net return (%)','Lợi suất ròng năm (%)',0]]],
['Stocks and shares','Cổ phiếu',[['shareBalance','Balance (VND)','Số dư (VND)',0],['shareAdd','Annual addition at year-end (VND)','Đầu tư vào cuối mỗi năm (VND)',0],['shareRate','Annual net return (%)','Lợi suất ròng năm (%)',0]]],
['Retirement sustainability','Khả năng duy trì quỹ hưu trí',[['expenses','Monthly expenses at retirement (VND)','Chi phí tháng khi nghỉ hưu (VND)',12000000],['other','Other monthly income (VND)','Thu nhập khác mỗi tháng (VND)',0],['postReturn','Retirement annual return (%)','Lợi suất khi nghỉ hưu (%)',3],['pensionGrowth','Pension growth assumption (%)','Giả định tăng lương hưu (%)',0],['duration','Forecast years','Số năm dự báo',40]]]];
let lang='vi', saved={}, rows=[];try{const s=JSON.parse(localStorage.getItem(key)||'{}');lang=s.lang==='en'?'en':'vi';saved=s.values||{}}catch{}
const tr=(en,vi)=>lang==='en'?en:vi;
function render(){document.documentElement.lang=lang;$('language').textContent=tr('Tiếng Việt','English');$('notice').textContent=tr('Illustrative estimate. Standard retirement only; whole contribution years and user-supplied average insured earnings. Enter each asset once. Contributions are annual, at year-end, not monthly. A common post-retirement return applies to the combined assets. No guaranteed returns or pension increases. Independent legal and language review pending.','Ước tính tham khảo. Chỉ áp dụng nghỉ hưu thông thường, số năm đóng tròn và mức bình quân do người dùng nhập. Chỉ nhập mỗi tài sản một lần. Khoản bổ sung được tính vào cuối mỗi năm, không phải hàng tháng. Sau khi nghỉ hưu, áp dụng một mức lợi suất chung cho tổng tài sản. Không bảo đảm lợi suất hoặc tăng lương hưu. Chưa có thẩm định pháp lý và ngôn ngữ độc lập.');$('calculate').textContent=tr('Calculate','Tính toán');$('reset').textContent=tr('Reset Vietnam','Đặt lại Việt Nam');$('fields').replaceChildren();for(const [en,vi,fields] of groups){const fs=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=tr(en,vi);fs.append(legend);for(const [id,e,v,d] of fields){const l=document.createElement('label');l.textContent=tr(e,v);let input;if(id==='sex'){input=document.createElement('select');for(const [val,label] of [['male',tr('Male','Nam')],['female',tr('Female','Nữ')]]){const o=document.createElement('option');o.value=val;o.textContent=label;input.append(o)}}else{input=document.createElement('input');input.type='number';input.step='any';input.required=true;}input.id=id;input.value=saved[id]??d;if(e.includes('(VND)'))RetireNumbers.attach(input);if(optionalAssets.has(id))RetireNumbers.optional(input);l.append(input);fs.append(l)}$('fields').append(fs)}renderCare($('fields'),saved,'vn',lang,'VND');}
function values(){return {...Object.fromEntries(groups.flatMap(g=>g[2]).map(([id])=>[id,id==='sex'?$(id).value:optionalAssets.has(id)&&$(id).value.trim()===''?0:RetireNumbers.read($(id))])),...readCare()}}
function track(event){try{if(parent!==window)parent.RetireAnalytics?.track(event,'vn')}catch{}}
function persist(){try{localStorage.setItem(key,JSON.stringify({lang,values:saved}))}catch{}}
const fmt=n=>Math.round(n).toLocaleString('en-US');
function calculate(){try{saved=values();const v=saved;const p=estimatePension({sex:v.sex,years:v.years,averageInsuredEarnings:v.earnings,retirementYear:v.retirementYear,ageMonths:v.age});const w=projectWealth({years:v.horizon,cash:{balance:v.cash,addition:v.cashAdd,returnRate:v.cashRate/100},investment:{balance:v.invest,addition:v.investAdd,returnRate:v.investRate/100,fee:v.fee/100},unitTrust:{balance:v.unitBalance,addition:v.unitAdd,returnRate:v.unitRate/100},shares:{balance:v.shareBalance,addition:v.shareAdd,returnRate:v.shareRate/100},inflation:v.inflation/100});const last=w.at(-1);
const accumulation=document.getElementById('v24VnAccum')
  ||document.createElement('div');

accumulation.id='v24VnAccum';
$('results').before(accumulation);

const series=[
  ['total','total',tr('Total wealth','Tổng tài sản')],
  ['bank','cash',tr('Cash and bank','Tiền mặt và ngân hàng')],
  ['unitTrust','unitTrust',tr('Unit trusts','Quỹ đầu tư')],
  ['shares','shares',tr('Stocks','Cổ phiếu')],
  ['otherLiquid','investment',tr('Other investments','Đầu tư khác')]
].map(([key,field,label])=>({
  key,label,points:w.map(r=>[r.year,r[field]])
}));

globalThis.RetireFinancialChart.render(accumulation,series,{
  currency:'VND',
  baseYear:v.retirementYear-v.horizon,
  title:tr('Projected retirement wealth','Tài sản dự kiến khi nghỉ hưu')
});
const l=retirementLongevity({balance:last.total,monthlyExpenses:v.expenses,monthlyPension:p.monthlyPension??0,monthlyOtherIncome:v.other,annualReturn:v.postReturn/100,inflation:v.inflation/100,pensionGrowth:v.pensionGrowth/100,retirementAge:v.age/12,years:v.duration,healthcare:v.healthcareEnabled?v.healthcare:null});const z=retirementLongevity({balance:last.total,monthlyExpenses:v.expenses,monthlyPension:p.monthlyPension??0,monthlyOtherIncome:v.other,annualReturn:0,inflation:v.inflation/100,pensionGrowth:v.pensionGrowth/100,retirementAge:v.age/12,years:v.duration,healthcare:v.healthcareEnabled?v.healthcare:null});const baseline=v.healthcareEnabled?retirementLongevity({...{balance:last.total,monthlyExpenses:v.expenses,monthlyPension:p.monthlyPension??0,monthlyOtherIncome:v.other,annualReturn:v.postReturn/100,inflation:v.inflation/100,pensionGrowth:v.pensionGrowth/100,retirementAge:v.age/12,years:v.duration,healthcare:v.healthcareEnabled?v.healthcare:null},healthcare:{...v.healthcare,careCost:0,careBenefit:0}}):null;const result=$('results');result.replaceChildren();result.parentNode.querySelector('[data-vn-forecast]')?.remove();result.parentNode.querySelector('[data-return-graph]')?.remove();for(const [label,val] of [[tr('Monthly pension','Lương hưu tháng'),p.eligible?fmt(p.monthlyPension)+' ₫':tr('Not eligible under standard model','Chưa đủ điều kiện theo mô hình')],[tr('Retirement assets','Tài sản khi nghỉ hưu'),fmt(last.total)+' ₫'],[tr('Today’s purchasing power','Sức mua hiện tại'),fmt(last.real)+' ₫'],[tr('Fund sustainability','Khả năng duy trì quỹ'),l.sustainable?tr('Survives forecast horizon','Đủ trong thời gian dự báo'):tr('First unfunded month: ','Tháng thiếu hụt đầu tiên: ')+l.depletionMonth]]){const p=document.createElement('p');p.textContent=label+': '+val;result.append(p)}rows=[[tr('Year','Năm'),tr('Cash','Tiền mặt'),tr('Other investments','Đầu tư khác'),tr('Unit trusts','Quỹ đầu tư'),tr('Shares','Cổ phiếu'),tr('Total','Tổng'),tr('Real value','Giá trị thực')],...w.map(x=>[x.year,x.cash,x.investment,x.unitTrust,x.shares,x.total,x.real]),[],[tr('Retirement year','Năm nghỉ hưu'),tr('Age','Tuổi'),tr('Balance','Số dư'),tr('Monthly expenses','Chi phí tháng'),tr('Monthly pension','Lương hưu tháng'),...(baseline?[careLabels('vn',lang)[15]+' (VND)']:[])],...l.rows.map((x,n)=>[x.month/12,x.age,x.balance,x.expenses,x.pension,...(baseline?[baseline.rows[n].balance]:[])])];const wrap=document.createElement('div');wrap.className='scroll';const table=document.createElement('table');for(const row of rows){const r=table.insertRow();for(const x of row)r.insertCell().textContent=typeof x==='number'?fmt(x):x}wrap.append(table);globalThis.RetireReturnGraph?.(result,[{label:v.postReturn+'%',points:l.rows.map(q=>[q.age,q.balance]),shortfall:l.depletionAge},{label:'0%',points:z.rows.map(q=>[q.age,q.balance]),shortfall:z.depletionAge}],{title:tr('Retirement savings (VND) by calendar year','Tài sản hưu trí (VND) theo năm'),calendar:{currency:'VND',origin:v.age/12,baseYear:v.retirementYear},shortfall:tr('First unfunded expense age','Tuổi bắt đầu thiếu hụt'),none:tr('Not reached','Chưa đến')});
globalThis.RetireProportionalChart(
  result,l.rows,{
    bank:last.cash,
    unitTrust:last.unitTrust,
    shares:last.shares,
    otherLiquid:last.investment
  },{
    currency:'VND',
    baseYear:v.retirementYear,
    lang
  }
);
const old=$('careComparison');if(old)old.remove();if(baseline){const c=careLabels('vn',lang),panel=document.createElement('div'),anchor=document.createElement('div');panel.id='careComparison';panel.append(anchor);result.parentNode.append(panel);globalThis.RetireReturnGraph(anchor,[{label:c[14],points:l.rows.map(q=>[q.age,q.balance]),shortfall:l.depletionAge},{label:c[15],points:baseline.rows.map(q=>[q.age,q.balance]),shortfall:baseline.depletionAge}],{title:c[16]+' (VND)',calendar:{currency:'VND',origin:v.age/12,baseYear:v.retirementYear},none:tr('No shortfall','Không thiếu hụt'),shortfall:tr('First shortfall age','Tuổi bắt đầu thiếu hụt')});}const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=tr('Detailed annual forecast','Dự báo chi tiết hằng năm');details.append(summary,wrap);const graph=result.nextElementSibling; if(graph?.matches('[data-return-graph]'))graph.after(details);else result.append(details);details.dataset.vnForecast='';persist();$('csv').disabled=$('xlsx').disabled=false}catch(e){document.querySelector('[data-v24-proportional]')?.remove();document.getElementById('v24VnAccum')?.remove();$('results').parentNode.querySelector('[data-return-graph]')?.remove();$('results').textContent=tr('Check your inputs.','Vui lòng kiểm tra dữ liệu.');rows=[];$('csv').disabled=$('xlsx').disabled=true}}
function download(data,type,name){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('calculator').addEventListener('submit',e=>{e.preventDefault();track('calculator_started');calculate();if(rows.length)track('calculation_completed')});$('language').onclick=()=>{saved=values();lang=lang==='vi'?'en':'vi';render();calculate()};$('reset').onclick=()=>{saved={};try{localStorage.removeItem(key)}catch{}render();calculate()};$('csv').onclick=()=>{track('csv_download');download(csvRows(rows),'text/csv;charset=utf-8','RetireAsia-VN.csv')};$('xlsx').onclick=()=>{track('xlsx_download');download(workbook(rows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','RetireAsia-VN.xlsx')};render();calculate();


/* V2.4 Automatic Calculation */
let v24CalculationTimer;

function v24ScheduleCalculation(){
  clearTimeout(v24CalculationTimer);

  v24CalculationTimer=setTimeout(()=>{
    const form=$('calculator');
    if(!form.checkValidity())return;
    calculate();
  },300);
}

$('calculator').addEventListener('input',e=>{
  if(!e.target.matches('input,select,textarea'))return;
  if(e.target.closest('[data-return-graph]'))return;
  if(e.target.type==='range'&&!e.target.id)return;
  v24ScheduleCalculation();
});

$('calculator').addEventListener('change',e=>{
  if(!e.target.matches('input,select,textarea'))return;
  if(e.target.closest('[data-return-graph]'))return;
  v24ScheduleCalculation();
});

$('calculator').addEventListener('submit',()=>{
  clearTimeout(v24CalculationTimer);
},true);

$('reset').addEventListener('click',()=>{
  clearTimeout(v24CalculationTimer);
  v24ScheduleCalculation();
});

$('language').addEventListener('click',()=>{
  clearTimeout(v24CalculationTimer);
},true);
