'use strict';
const $ = id => document.getElementById(id);
let thai = false;
const copy = {
  en: {
    title:'RetireAsia Thailand', subtitle:'Three-pillar retirement wealth planner',
    warning:'Separate Section 33/39, Section 40, NSF and Provident Fund scenarios are included. CARE is an illustrative estimate based on an SSO draft technical specification and requires official RE data; it is not a confirmed entitlement. Results are not official benefit quotations. Independent Thai statutory and native-language reviews are pending. Financial inputs remain in your browser. Optional usage analytics on the main website require consent and do not include financial inputs.',
    profile:'Retirement profile', ageLabel:'Current age', retireLabel:'Retirement age', inflLabel:'Annual inflation (%)',
    p1:'Pillar 1 — Employment / Provident Fund savings', p2:'Pillar 2 — Personal cash and bank savings', p3:'Pillar 3 — Investment portfolio',
    bal:'Current balance (THB)', add:'Annual addition (THB)', p3bal:'Current portfolio value (THB)', p3add:'Annual investment (THB)', ret:'Assumed annual net return (%)', growth:'Annual increase in additions (%)',
    p3bal:'Current portfolio value (THB)', p3add:'Annual investment (THB)', assetNote:'You can include unit trusts, stocks, ETFs, REITs and bonds. Do not count the same asset twice.',
    resultTitle:'Projected wealth at retirement', calc:'Calculate', thPillar:'Pillar', thBalance:'Projected balance', forecastTitle:'Annual forecast', yearH:'Age', p1H:'Pillar 1', p2H:'Pillar 2', p3H:'Pillar 3', totalH:'Combined',
    real:'In today’s purchasing power', disclaimer:'Illustrative projection, not a statutory benefit quote or investment advice. Annual effective returns are applied to opening balances; additions are made at year end and increase annually using your assumption. Returns are not guaranteed. Tax, statutory limits, market volatility and scheme eligibility are not modelled.',
    invalid:'Please check your inputs: retirement age must exceed current age; balances and additions cannot be negative; return assumptions must be between -100% and 100%; annual addition growth must be between -100% and 1,000%.',
    totalLabel:'Combined retirement wealth', csvExport:'Export forecast CSV', excelExport:'Export Excel (.xlsx)'
  },
  th: {
    title:'RetireAsia ประเทศไทย', subtitle:'เครื่องมือวางแผนความมั่งคั่งเพื่อวัยเกษียณ',
    warning:'มีแบบจำลองแยกสำหรับมาตรา 33/39 มาตรา 40 กอช. และกองทุนสำรองเลี้ยงชีพ CARE เป็นเพียงการประมาณการตามข้อกำหนดทางเทคนิคฉบับร่างของ สปส. และต้องใช้ข้อมูล RE อย่างเป็นทางการ ไม่ใช่การยืนยันสิทธิประโยชน์ ผลลัพธ์ไม่ใช่การรับรองสิทธิประโยชน์อย่างเป็นทางการ การตรวจสอบกฎหมายและภาษาไทยโดยผู้เชี่ยวชาญอิสระยังไม่เสร็จสิ้น ข้อมูลทางการเงินอยู่ในเบราว์เซอร์ของคุณ การวิเคราะห์การใช้งานบนเว็บไซต์หลักเป็นทางเลือก ต้องได้รับความยินยอม และไม่รวมข้อมูลทางการเงิน',
    profile:'ข้อมูลการเกษียณ', ageLabel:'อายุปัจจุบัน', retireLabel:'อายุเกษียณ', inflLabel:'เงินเฟ้อต่อปี (%)',
    p1:'เสาหลักที่ 1 — เงินออมจากการทำงาน / กองทุนสำรองเลี้ยงชีพ', p2:'เสาหลักที่ 2 — เงินสดและเงินฝากส่วนบุคคล', p3:'เสาหลักที่ 3 — พอร์ตการลงทุน',
    bal:'ยอดเงินปัจจุบัน (บาท)', add:'เงินออมเพิ่มต่อปี (บาท)', p3bal:'มูลค่าพอร์ตปัจจุบัน (บาท)', p3add:'เงินลงทุนเพิ่มต่อปี (บาท)', ret:'ผลตอบแทนสุทธิต่อปีที่สมมติ (%)', growth:'อัตราเพิ่มเงินออมต่อปี (%)',
    p3bal:'มูลค่าพอร์ตปัจจุบัน (บาท)', p3add:'เงินลงทุนเพิ่มต่อปี (บาท)', assetNote:'สามารถรวมกองทุนรวม หุ้น ETF REIT และตราสารหนี้ โปรดอย่านับสินทรัพย์เดียวกันซ้ำ',
    resultTitle:'ความมั่งคั่งที่คาดการณ์ ณ วันเกษียณ', calc:'คำนวณ', thPillar:'เสาหลัก', thBalance:'ยอดเงินที่คาดการณ์', forecastTitle:'ประมาณการรายปี', yearH:'อายุ', p1H:'เสาหลัก 1', p2H:'เสาหลัก 2', p3H:'เสาหลัก 3', totalH:'รวม',
    real:'มูลค่าตามกำลังซื้อในปัจจุบัน', disclaimer:'เป็นการประมาณการเพื่อประกอบการวางแผน ไม่ใช่การรับรองสิทธิประโยชน์ตามกฎหมายหรือคำแนะนำการลงทุน ใช้ผลตอบแทนรายปีคำนวณจากยอดต้นปี และเพิ่มเงินออมปลายปีตามอัตราที่กำหนด ผลตอบแทนไม่รับประกัน ไม่รวมภาษี เพดานเงินสมทบ ความผันผวนของตลาด และเงื่อนไขสิทธิประโยชน์',
    invalid:'โปรดตรวจสอบข้อมูล: อายุเกษียณต้องมากกว่าอายุปัจจุบัน ยอดเงินและเงินออมต้องไม่ติดลบ ผลตอบแทนต้องอยู่ระหว่าง -100% ถึง 100% และอัตราเพิ่มเงินออมอยู่ระหว่าง -100% ถึง 1,000%',
    totalLabel:'ความมั่งคั่งเพื่อวัยเกษียณรวม', csvExport:'ส่งออกประมาณการ CSV', excelExport:'ส่งออก Excel (.xlsx)'
  }
};
function money(n) { return '฿' + Math.round(n).toLocaleString('en-US'); }
let latestProjection = null;
function trackEvent(event){try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'retireasia:thailand-analytics',event},'*');}catch(e){}}
function forecastRows(){ if(!latestProjection) return []; return latestProjection.annual.map(r=>[r.age,r.employment,r.cash,r.investments,r.combined,r.todayValue]); }
function csvCell(v){const s=String(v??'');return '"'+s.replace(/"/g,'""')+'"';}
function exportCSV(){const headers=['Age','Pillar 1 employment / provident scenario (THB)','Pillar 2 cash and bank (THB)','Pillar 3 investments (THB)','Combined wealth (THB)','Combined wealth in today’s money (THB)'];const csv=RetireExcel.csv(headers,forecastRows());const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='RetireAsia-Thailand-forecast.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);trackEvent('csv_download');}
function exportExcel(){const headers=['Age','Pillar 1 employment / provident scenario (THB)','Pillar 2 cash and bank (THB)','Pillar 3 investments (THB)','Combined wealth (THB)','Combined wealth in today’s money (THB)'];RetireExcel.download('RetireAsia-Thailand-forecast.xlsx',headers,forecastRows(),[0]);trackEvent('xlsx_download');}
function render() {
  try {
    const data = RetireAsiaThailandEngine.projectPlan({
      currentAge: Number($('age').value), retirementAge: Number($('retire').value), inflation: Number($('infl').value),
      pillars: [
        { name:'employment', openingBalance:RetireNumbers.read($('b1')), annualContribution:RetireNumbers.read($('a1')), annualReturn:$('r1').value, contributionGrowth:$('g1').value },
        { name:'cash', openingBalance:RetireNumbers.read($('b2')), annualContribution:RetireNumbers.read($('a2')), annualReturn:$('r2').value, contributionGrowth:$('g2').value },
        { name:'investments', openingBalance:RetireNumbers.read($('b3')), annualContribution:RetireNumbers.read($('a3')), annualReturn:$('r3').value, contributionGrowth:$('g3').value }
      ]
    });
    latestProjection = data;
    globalThis.RetireTHProjection={
      currentAge:Number($('age').value),
      retirementAge:Number($('retire').value),
      employment:data.pillars[0].finalBalance,
      cash:data.pillars[1].finalBalance,
      investments:data.pillars[2].finalBalance
    };

    document.dispatchEvent(
      new CustomEvent('retireasia:th-projection')
    );


try{
const pillarChart=document.getElementById('v24PillarAccum')||document.createElement('div');
pillarChart.id='v24PillarAccum';
$('projectionBars').after(pillarChart);
const pillarSeries=data.pillars.map((p,i)=>({
 key:['statutory','bank','otherLiquid'][i],
 label:thai?['เงินออมจากการทำงาน','เงินสดและเงินฝาก','เงินลงทุน'][i]:['Employment savings','Cash and bank','Investments'][i],
 points:[[0,p.openingBalance],...p.forecast.map(r=>[r.year,r.closingBalance])]
}));
globalThis.RetireFinancialChart.render(pillarChart,[
 {key:'total',label:thai?'รวมทั้งหมด':'Total wealth',points:pillarSeries[0].points.map(([y],i)=>[y,pillarSeries.reduce((sum,s)=>sum+s.points[i][1],0)])},
 ...pillarSeries
],{currency:'THB',baseYear:new Date().getFullYear(),title:thai?'ประมาณการสินทรัพย์ก่อนเกษียณ':'Projected retirement wealth'});


}catch(chartError){
  document.getElementById('v24PillarAccum')?.remove();
  console.error('Thailand accumulation chart:',chartError);
}

    $('thCsv').disabled = false; $('thExcel').disabled = false;
    $('error').textContent = '';
    $('total').textContent = money(data.total);
    $('real').textContent = copy[thai?'th':'en'].real + ': ' + money(data.todayValue);
    const pillarLabels = thai ? ['เสาหลักที่ 1','เสาหลักที่ 2','เสาหลักที่ 3'] : ['Pillar 1','Pillar 2','Pillar 3'];
    const totalLabel = thai ? 'รวมทั้งหมด' : 'Total';
    $('breakdown').innerHTML = data.pillars.map((p,i) => `<tr><td>${pillarLabels[i]}</td><td>${money(p.finalBalance)}</td></tr>`).join('') + `<tr><th>${totalLabel}</th><th>${money(data.total)}</th></tr>`;
    const totals = data.pillars.map(p=>p.finalBalance);
    $('projectionBars').hidden=false;
    ['bar1','bar2','bar3'].forEach((id,i)=>{const share=data.total?totals[i]/data.total*100:0;$(id).style.width=share+'%';$('barLabel'+(i+1)).textContent=pillarLabels[i];$('barValue'+(i+1)).textContent=share.toFixed(1)+'%';});
    $('forecast').innerHTML = data.annual.map(row=>`<tr><td>${row.age}</td><td>${money(row.employment)}</td><td>${money(row.cash)}</td><td>${money(row.investments)}</td><th>${money(row.combined)}</th></tr>`).join('');
  } catch (e) {
    latestProjection = null;
    document.getElementById('v24PillarAccum')?.remove();

    globalThis.RetireTHProjection=null;
    document.dispatchEvent(new CustomEvent(
      'retireasia:th-projection',{detail:null}
    ));

    $('projectionBars').hidden=true;
    $('thCsv').disabled = true; $('thExcel').disabled = true;
    $('error').textContent = copy[thai?'th':'en'].invalid;
    $('total').textContent = '—'; $('real').textContent = ''; $('breakdown').innerHTML = ''; $('forecast').innerHTML = '';
  }
}
function applyStatutoryLanguage() {
  document.querySelectorAll('#statutoryModules [data-en][data-th]').forEach(el => {
    const value = thai ? el.getAttribute('data-th') : el.getAttribute('data-en');
    el.textContent = value;
  });
  const actions = {
    s33calc:['Estimate legacy pension','ประมาณการบำนาญตามหลักเกณฑ์เดิม'],
    s39calc:['Check Section 39 scenario','ตรวจสอบแบบจำลองมาตรา 39'],
    s40calc:['Check Section 40 scenario','ตรวจสอบแบบจำลองมาตรา 40'],
    nsfcalc:['Estimate NSF scenario','ประมาณการแบบจำลอง กอช.'],
    pvdcalc:['Estimate fund accumulation','ประมาณการเงินสะสมในกองทุน'],
    drawcalc:['Estimate drawdown','ประมาณการถอนเงินหลังเกษียณ']
  };
  Object.entries(actions).forEach(([id,labels])=>{ if($(id)) $(id).textContent=labels[thai?1:0]; });
}
function setLanguage() {
  thai = !thai;
  document.documentElement.lang = thai?'th':'en';
  const c = copy[thai?'th':'en'];
  Object.entries(c).forEach(([id,value])=>{ if ($(id)) $(id).textContent=value; });
  ['p1bal','p2bal'].forEach(id=>$(id).textContent=c.bal);
  ['p1add','p2add'].forEach(id=>$(id).textContent=c.add);
  $('p3bal').textContent=c.p3bal; $('p3add').textContent=c.p3add;
  ['p1ret','p2ret','p3ret'].forEach(id=>$(id).textContent=c.ret);
  ['p1growth','p2growth','p3growth'].forEach(id=>$(id).textContent=c.growth);
  applyStatutoryLanguage();
  window.RetireAsiaThailandRefreshStatutoryOutputs?.();
  $('thCsv').textContent=c.csvExport; $('thExcel').textContent=c.excelExport;
  $('lang').textContent = thai?'English':'ภาษาไทย';
  document.documentElement.lang = thai?'th':'en';
  if(window.parent!==window)window.parent.postMessage({type:'retireasia:thailand-language',lang:document.documentElement.lang},'*');
  render();
}
$('lang').addEventListener('click',setLanguage);
applyStatutoryLanguage();
$('calc').addEventListener('click',()=>{render();if(latestProjection){trackEvent('calculator_started');trackEvent('calculation_completed');}});
$('thCsv').addEventListener('click',exportCSV);
$('thExcel').addEventListener('click',exportExcel);

const thMainInputIds=[
  'age','retire','infl',
  'b1','a1','r1','g1',
  'b2','a2','r2','g2',
  'b3','a3','r3','g3'
];

const thMainStorage='retireasia-th-main-v24';

try{
  const saved=JSON.parse(
    localStorage.getItem(thMainStorage)||'{}'
  );

  for(const id of thMainInputIds){
    if(typeof saved[id]==='string'){
      $(id).value=saved[id];
    }
  }
}catch{}

document.querySelectorAll('.money').forEach(
  el=>RetireNumbers.attach(el)
);

function thSaveMain(){
  try{
    localStorage.setItem(
      thMainStorage,
      JSON.stringify(Object.fromEntries(
        thMainInputIds.map(id=>[
          id,$(id).value
        ])
      ))
    );
  }catch{}
}

for(const id of thMainInputIds){
  for(const event of ['input','change']){
    $(id).addEventListener(event,()=>{
      thSaveMain();
      render();
    });
  }
}

render();
