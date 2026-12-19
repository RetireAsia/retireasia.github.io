(function(){'use strict';
const ASSET_KEYS=Object.freeze(['bank','unitTrust','shares','otherLiquid']);
function projectAssets({assets={},years}){
 if(!Number.isInteger(years)||years<0||years>100||!assets||typeof assets!=='object'||Array.isArray(assets)||Object.keys(assets).some(k=>!ASSET_KEYS.includes(k)))throw new RangeError('Invalid asset projection');
 const entries=ASSET_KEYS.map(key=>{const {balance=0,monthlySaving=0,annualReturn=0}=assets[key]??{};if(![balance,monthlySaving,annualReturn].every(Number.isFinite)||balance<0||monthlySaving<0||annualReturn<=-100)throw new RangeError('Invalid '+key);return {key,balance,monthlySaving,rate:(1+annualReturn/100)**(1/12),contributions:0};});
 const snapshot=year=>{const balances=Object.fromEntries(entries.map(e=>[e.key,e.balance])),total=entries.reduce((s,e)=>s+e.balance,0),contributions=entries.reduce((s,e)=>s+e.contributions,0);if(![total,contributions].every(Number.isFinite))throw new RangeError('Asset overflow');return {year,balances,total,contributions};};
 const rows=[snapshot(0)];for(let y=1;y<=years;y++){for(let m=0;m<12;m++)for(const e of entries){e.balance=e.balance*e.rate+e.monthlySaving;e.contributions+=e.monthlySaving;}rows.push(snapshot(y));}return { ...rows.at(-1),rows};
}

function drawdown({assets={},monthlyExpense,monthlyIncome=0,inflation=0,years,order=ASSET_KEYS,zeroReturns=false,statutoryBalance=0,statutoryReturn=0,accessMonths=0,incomeStartMonths=0,incomeGrowth=0,incomeElapsedMonths=0,annualExpenseSteps=false,healthcare=null,retirementAge=60}){
 if(!Number.isInteger(incomeStartMonths)||incomeStartMonths<0||!Number.isInteger(incomeElapsedMonths)||incomeElapsedMonths<0||!Number.isFinite(incomeGrowth)||incomeGrowth<=-100||![statutoryBalance,statutoryReturn].every(Number.isFinite)||statutoryBalance<0||statutoryReturn<=-100||!Number.isInteger(accessMonths)||accessMonths<0||!Number.isInteger(years)||years<1||years>100||![monthlyExpense,monthlyIncome,inflation].every(Number.isFinite)||monthlyExpense<0||monthlyIncome<0||inflation<=-100||!Array.isArray(order)||order.length!==4||new Set(order).size!==4||order.some(k=>!ASSET_KEYS.includes(k))||Object.keys(assets).some(k=>!ASSET_KEYS.includes(k)))throw new RangeError('Invalid drawdown');
 const care=healthcare?RetireHealthcare.validateHealthcare(healthcare):null;
 const accounts=Object.fromEntries(ASSET_KEYS.map(k=>{const {balance=0,annualReturn=0}=assets[k]??{};if(![balance,annualReturn].every(Number.isFinite)||balance<0||annualReturn<=-100)throw new RangeError('Invalid asset');return [k,{balance,rate:zeroReturns?1:(1+annualReturn/100)**(1/12)}]}));
 let locked=statutoryBalance,available=0;const sr=zeroReturns?1:(1+statutoryReturn/100)**(1/12);if(accessMonths===0){available=locked;locked=0;}let shortfall=0,firstShortfall=null,expense=monthlyExpense;const inf=(1+inflation/100)**(1/12);
 const snapshot=year=>{const balances=Object.fromEntries(ASSET_KEYS.map(k=>[k,accounts[k].balance])),total=Object.values(balances).reduce((a,b)=>a+b,0)+available+locked;if(![total,shortfall,expense].every(Number.isFinite))throw new RangeError('Overflow');return {year,balances,total,shortfall,locked,statutoryAvailable:available,accessible:total-locked};};
 const rows=[snapshot(0)];for(let m=0;m<years*12;m++){if(m===accessMonths){available+=locked;locked=0;}locked*=sr;available*=sr;for(const k of ASSET_KEYS)accounts[k].balance*=accounts[k].rate;const income=m<incomeStartMonths?0:monthlyIncome*(1+incomeGrowth/100)**Math.floor((m-incomeStartMonths+incomeElapsedMonths)/12);const h=care?RetireHealthcare.healthcareMonth(care,retirementAge,m):null;let need=expense-income+(h?h.medical+h.premiums+h.care-h.benefits:0);if(need<0){accounts.bank.balance-=need;need=0;}for(const k of order){const take=Math.min(need,accounts[k].balance);accounts[k].balance-=take;need-=take;}const statutoryTake=Math.min(need,available);available-=statutoryTake;need-=statutoryTake;if(need>1e-8&&firstShortfall===null)firstShortfall=m;shortfall+=need;if(!annualExpenseSteps)expense*=inf;else if((m+1)%12===0)expense*=1+inflation/100;if(m+1===accessMonths){available+=locked;locked=0;}if((m+1)%12===0)rows.push(snapshot((m+1)/12));}
 return {rows,firstShortfall,monthsFunded:firstShortfall??years*12,shortfall};
}
function compareDrawdown(input){return {withReturn:drawdown(input),withoutReturn:drawdown({...input,zeroReturns:true})};}

const root=document.getElementById('thMultiAssets'),$=id=>document.getElementById(id),tr=(en,th)=>document.documentElement.lang==='th'?th:en;const names=[['Cash and bank','เงินสดและเงินฝาก'],['Unit trusts','กองทุนรวม'],['Stocks and shares','หุ้น'],['Other liquid assets','สินทรัพย์สภาพคล่องอื่น']];const labels=[['Current value (THB)','มูลค่าปัจจุบัน (บาท)'],['Monthly addition (THB)','เงินออมเพิ่มต่อเดือน (บาท)'],['Annual return (%)','ผลตอบแทนต่อปี (%)']];let rows=[];const props=['balance','monthlySaving','annualReturn'];root.innerHTML='<h2 data-title></h2><p data-note></p><div data-fields></div><button type="button" data-calc></button><button type="button" data-reset></button><div class="big" data-total></div><p data-result></p><div data-chart></div><details><summary data-summary></summary><div data-table style="overflow-x:auto"></div></details><button type="button" data-csv>CSV</button><button type="button" data-excel>Excel</button>';const q=s=>root.querySelector(s);for(const [i,k] of ASSET_KEYS.entries()){const f=document.createElement('fieldset');f.innerHTML='<legend></legend><div class="grid"></div>';for(const [j,p] of props.entries()){const l=document.createElement('label');l.innerHTML='<span></span><input type="number" step="any" value="0">';const e=l.lastElementChild;e.dataset.key=k;e.dataset.prop=p;e.min=j===2?-99.99:0;if(j!==2){RetireNumbers.attach(e);RetireNumbers.optional(e);}f.lastElementChild.append(l);}q('[data-fields]').append(f);}const prefix='th_asset_',careLang=()=>document.documentElement.lang==='th'?'th':'en';const mountCare=state=>{root.querySelector('#'+prefix+'healthcare')?.remove();RetireHealthcare.renderCare(q('[data-fields]'),state,'th',careLang(),'THB',prefix);};mountCare({});let exportHeads=[];function translate(){q('[data-title]').textContent=tr('Separate liquid asset scenario','แบบจำลองสินทรัพย์สภาพคล่องแยกต่างหาก');q('[data-note]').textContent=tr('Replaces the existing cash, investment and drawdown balance inputs for this scenario only. Employment savings are excluded. Uses the retirement ages above and expenses, pension, inflation and period from the drawdown section. Do not add the two scenarios.','ใช้แทนยอดเงินสด เงินลงทุน และยอดเงินเริ่มต้นของแบบจำลองถอนเงินเฉพาะกรณีนี้ ไม่รวมเงินออมจากการจ้างงาน ใช้อายุเกษียณด้านบนและค่าใช้จ่าย บำนาญ เงินเฟ้อ และระยะเวลาจากส่วนถอนเงิน ห้ามรวมผลสองแบบจำลอง');q('[data-calc]').textContent=tr('Calculate assets','คำนวณสินทรัพย์');q('[data-reset]').textContent=tr('Reset assets','ล้างข้อมูลสินทรัพย์');q('[data-summary]').textContent=tr('Annual asset forecast','ประมาณการสินทรัพย์รายปี');[...root.querySelectorAll('[data-fields] > fieldset')].forEach((f,i)=>{f.querySelector('legend').textContent=tr(...names[i]);[...f.querySelectorAll('label span')].forEach((s,j)=>s.textContent=tr(...labels[j]));});}const headers=()=>[tr('Year','ปี'),...names.map(n=>tr(...n)),tr('Total','รวม'),tr('Shortfall','เงินขาด'),tr('Without returns','ไม่มีผลตอบแทน')];function calc(){translate();rows=[];q('[data-chart]').replaceChildren();q('[data-table]').replaceChildren();try{const read=id=>{const e=$(id);if(!e.value.trim())throw Error('Missing input');return Number(e.value.replaceAll(',',''));};const assets=Object.fromEntries(ASSET_KEYS.map(k=>[k,Object.fromEntries([...root.querySelectorAll('input[data-key="'+k+'"]')].map(e=>{if(!e.value||!e.validity.valid)throw Error('Invalid asset');return [e.dataset.prop,e.value.trim()===''?0:RetireNumbers.read(e)];}))]));const p=projectAssets({assets,years:read('retire')-read('age')});
const accumulation=root.querySelector('[data-v24-accumulation]')||document.createElement('div');
accumulation.dataset.v24Accumulation='';
q('[data-total]').after(accumulation);
globalThis.RetireFinancialChart.render(accumulation,[
 {key:'total',label:tr('Total liquid assets','สินทรัพย์สภาพคล่องรวม'),points:p.rows.map(r=>[r.year,r.total])},
 ...ASSET_KEYS.map((k,i)=>({key:k,label:tr(...names[i]),points:p.rows.map(r=>[r.year,r.balances[k]])}))
],{currency:'THB',baseYear:new Date().getFullYear(),title:tr('Projected liquid assets','ประมาณการสินทรัพย์สภาพคล่อง')});
const years=read('drawyears'),care=RetireHealthcare.readCare(prefix),retirementAge=read('retire'),input={...{assets:Object.fromEntries(ASSET_KEYS.map(k=>[k,{balance:p.balances[k],annualReturn:assets[k].annualReturn}])),years,monthlyExpense:read('drawexpense'),monthlyIncome:read('drawpension'),inflation:read('drawinflation'),incomeGrowth:read('drawpensiongrowth')},retirementAge,healthcare:care.healthcareEnabled?care.healthcare:null},d=compareDrawdown(input),baseline=care.healthcareEnabled?compareDrawdown({...input,healthcare:{...care.healthcare,careCost:0,careBenefit:0}}).withReturn:null;const w=d.withReturn,z=d.withoutReturn;q('[data-total]').textContent='THB '+p.total.toLocaleString('en-US',{maximumFractionDigits:2});q('[data-result]').textContent=w.firstShortfall===null?tr('Funded throughout selected period','เงินเพียงพอตลอดระยะเวลาที่เลือก'):tr('First shortfall after ','เงินเริ่มขาดหลัง ')+w.monthsFunded+tr(' months',' เดือน');globalThis.RetireReturnGraph(q('[data-chart]'),[{label:tr('With returns','มีผลตอบแทน'),points:w.rows.map(r=>[r.year,r.total]),shortfall:w.firstShortfall===null?null:w.monthsFunded/12},{label:tr('Without returns','ไม่มีผลตอบแทน'),points:z.rows.map(r=>[r.year,r.total]),shortfall:z.firstShortfall===null?null:z.monthsFunded/12}],{title:tr('Liquid assets (THB)','สินทรัพย์สภาพคล่อง (บาท)'),calendar:{currency:'THB',origin:0,baseYear:new Date().getFullYear()+read('retire')-read('age')},end:years,shortfall:tr('First shortfall','เงินเริ่มขาด'),none:tr('Not reached','ไม่ถึง')});
globalThis.RetireIndividualAssetChart?.(
  q('[data-chart]'),
  w.rows,
  {
    currency:'THB',
    baseYear:new Date().getFullYear()
      +read('retire')-read('age'),
    lang:careLang()
  }
);
exportHeads=[...headers(),...(baseline?[RetireHealthcare.careLabels('th',careLang())[15]+' (THB)']:[])];root.querySelector('[data-care-scenario]')?.remove();if(baseline){const box=document.createElement('div'),anchor=document.createElement('div');box.dataset.careScenario='';box.append(anchor);root.append(box);const c=RetireHealthcare.careLabels('th',careLang());globalThis.RetireReturnGraph(anchor,[{label:c[14],points:w.rows.map(r=>[retirementAge+r.year,r.total]),shortfall:w.firstShortfall===null?null:retirementAge+w.firstShortfall/12},{label:c[15],points:baseline.rows.map(r=>[retirementAge+r.year,r.total]),shortfall:baseline.firstShortfall===null?null:retirementAge+baseline.firstShortfall/12}],{title:c[16]+' (THB)',calendar:{currency:'THB',origin:retirementAge,baseYear:new Date().getFullYear()+read('retire')-read('age')},shortfall:tr('First shortfall','เงินเริ่มขาด'),none:tr('Not reached','ไม่ถึง')});}rows=w.rows.map((r,i)=>[r.year,...ASSET_KEYS.map(k=>r.balances[k]),r.total,r.shortfall,z.rows[i].total,...(baseline?[baseline.rows[i].total]:[])]);q('[data-table]').innerHTML='<table><thead><tr>'+exportHeads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(n=>'<td>'+n.toLocaleString('en-US',{maximumFractionDigits:2})+'</td>').join('')+'</tr>').join('')+'</tbody></table>';}catch(e){q('[data-total]').textContent=tr('Check inputs','ตรวจสอบข้อมูล');q('[data-result]').textContent='';}}q('[data-calc]').onclick=calc;

/* V2.4 Automatic Calculation */
{
  const scope=root;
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

      calc();
    },300);
  };

  scope.addEventListener('input',schedule);
  scope.addEventListener('change',schedule);
  scope.addEventListener('submit',()=>{
    clearTimeout(timer);
  },true);
}
q('[data-reset]').onclick=()=>{root.querySelectorAll('input[data-key]').forEach(e=>e.value=0);mountCare({});calc();};q('[data-excel]').onclick=()=>{if(rows.length)RetireExcel.download('RetireTH-assets.xlsx',exportHeads,rows,[0]);};q('[data-csv]').onclick=()=>{if(!rows.length)return;const u=URL.createObjectURL(new Blob([RetireExcel.csv(exportHeads,rows)],{type:'text/csv'}));const a=document.createElement('a');a.href=u;a.download='RetireTH-assets.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};new MutationObserver(()=>{const care=RetireHealthcare.readCare(prefix);mountCare(care);calc()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});translate();})();