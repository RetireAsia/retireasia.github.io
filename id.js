(()=>{'use strict';const $=id=>document.getElementById(id),key='retireasia-id-v1';const defs={age:40,birthMonth:6,years:20,wage:10000000,growth:3,jhtBalance:50000000,jhtReturn:5,jpBalance:0,jpReturn:5,months:0,historicalWage:0,ceiling:10547400,ceilingGrowth:4,indexation:3,benefitGrowth:3,gapMonthsPerYear:0};const extraDefaults={jhtClaimBalance:50000000,jhtMembershipMonths:120,jhtClaimType:'retirement_preparation',jhtPreviouslyClaimed:false,idRetSavings:500000000,idRetExpense:8000000,idRetPension:2000000,idRetInflation:3,idRetReturn:4,idRetYears:30};const labels=['Age at start of 2026','Birthday month (1=Jan, 12=Dec)','Projection years (to age 65)','Monthly eligible wages (IDR)','Annual wage growth (%)','Opening JHT savings (IDR)','Assumed JHT return (%)','Opening JP contribution accumulation (IDR)','Assumed JP lump-sum return (%)','Past JP contribution months','Past indexed average monthly wage (IDR)','2026 JP wage ceiling published by BPJS (IDR)','Assumed future ceiling growth (%)','Assumed wage indexation (%)','Assumed benefit-limit growth (%)','Contribution-gap months per projected year (first months paused)'];let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}for(const [k,v] of Object.entries(extraDefaults)){if($(k)){if(k==='jhtPreviouslyClaimed')$(k).checked=typeof saved[k]==='boolean'?saved[k]:v;else $(k).value=saved[k]??v;}}for(const k of ['jhtClaimBalance','idRetSavings','idRetExpense','idRetPension'])RetireNumbers.attach($(k));let rows=[];let isID=false;function persistAll(){try{const data={};for(const k of Object.keys(defs))data[k]=RetireNumbers.read($('id_'+k));for(const [k,v] of Object.entries(extraDefaults))data[k]=k==='jhtPreviouslyClaimed'?$(k).checked:k==='jhtClaimType'?$(k).value:RetireNumbers.read($(k));if($('id_main_healthcareEnabled'))Object.assign(data,RetireHealthcare.readCare('id_main_'));localStorage.setItem(key,JSON.stringify(data));}catch{}}Object.keys(defs).forEach((k,i)=>{const l=document.createElement('label'),e=document.createElement('input');l.textContent=labels[i];Object.assign(e,{type:'number',required:true,min:0,step:'any',id:'id_'+k,value:Number.isFinite(saved[k])?saved[k]:defs[k]});if(['wage','jhtBalance','jpBalance','historicalWage','ceiling'].includes(k))RetireNumbers.attach(e);if(['jhtBalance','jpBalance','historicalWage'].includes(k))RetireNumbers.optional(e);l.append(e);$('idInputs').append(l)});const cols=['year','age','birthMonth','jht','je','jr','ji','jp','pe','pr','pi','months','average','pension','lump'];let headers=['Year','Age at year end','Birthday month','JHT balance (IDR)','JHT employee cumulative (IDR)','JHT employer cumulative (IDR)','JHT annual growth (IDR)','JP illustrative accumulation (IDR)','JP employee cumulative (IDR)','JP employer cumulative (IDR)','JP annual growth (IDR)','JP contribution months','Indexed average wage (IDR)','Monthly pension estimate (IDR)','JP lump sum alternative (IDR)'];const fmt=(v,k)=>['year','age','birthMonth','months'].includes(k)?String(v):v.toFixed(2);function calc(){rows=[];
globalThis.RetireIDProjection=null;
document.dispatchEvent(
  new CustomEvent('retireasia:id-projection',{
    detail:null
  })
);
$('idAnnual').textContent='';$('idTotal').textContent='—';$('idPension').textContent='';try{const p=Object.fromEntries(Object.keys(defs).map(k=>[k,RetireNumbers.read($('id_'+k))]));rows=BPJS.project(p);
const bpjsChart=document.getElementById('v24BpjsAccum')||document.createElement('div');
bpjsChart.id='v24BpjsAccum';
$('idPension').after(bpjsChart);
globalThis.RetireFinancialChart.render(bpjsChart,[
 {key:'statutory',label:isID?'Saldo JHT':'JHT savings',points:[[0,p.jhtBalance],...rows.map((r,i)=>[i+1,r.jht])]},
 {key:'restricted',label:isID?'Alternatif JP ilustratif':'Illustrative JP lump-sum alternative',dash:true,points:[[0,p.jpBalance],...rows.map((r,i)=>[i+1,r.jp])]}
],{currency:'IDR',baseYear:new Date().getFullYear(),title:isID?'Proyeksi JHT dan JP':'Projected JHT and JP balances'});
const r=rows.at(-1);
globalThis.RetireIDProjection={
  currentAge:p.age,
  retirementAge:p.age+p.years,
  benefits:{
    jht:r.jht,
    jp:r.jp,
    pension:r.pension,
    lump:r.lump,
    months:r.months,
    eligible:r.eligible
  }
};

document.dispatchEvent(
  new CustomEvent('retireasia:id-projection',{
    detail:globalThis.RetireIDProjection
  })
);
$('idTotal').textContent='Rp '+r.jht.toLocaleString('id-ID',{maximumFractionDigits:0});$('idPension').textContent=!r.eligible?(isID?'Usia pensiun JP belum tercapai':'JP retirement age not yet reached'):r.months>=180?(isID?'Estimasi JP bulanan: Rp ':'Illustrative monthly JP: Rp ')+Math.round(r.pension).toLocaleString('id-ID'):(isID?'Estimasi JP sekaligus: Rp ':'Illustrative JP lump sum: Rp ')+Math.round(r.lump).toLocaleString('id-ID');$('idAnnual').innerHTML='<table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cols.map(k=>'<td>'+(['year','age','birthMonth','months'].includes(k)?fmt(r[k],k):RetireNumbers.display(r[k]))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';persistAll();$('idStatus').textContent=isID?'Input disimpan di perangkat ini.':'Inputs saved locally.'}catch(e){$('idStatus').textContent=e.message}}$('idForm').onsubmit=e=>{e.preventDefault();globalThis.RetireAnalytics?.track('calculator_started','id');calc();if(rows.length)globalThis.RetireAnalytics?.track('calculation_completed','id')};

/* V2.4 Automatic Calculation */
{
  const scope=$('idForm');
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
$('idReset').onclick=()=>{if(confirm(isID?'Atur ulang input Indonesia?':'Reset Indonesia inputs?')){
localStorage.removeItem('retireasia-v24-transfer-id');
document.dispatchEvent(new Event('retireasia:id-transfer-reset'));
for(const k in defs)RetireNumbers.write($('id_'+k),defs[k]);for(const [k,v] of Object.entries(extraDefaults)){if(k==='jhtPreviouslyClaimed')$(k).checked=v;else if(k==='jhtClaimType')$(k).value=v;else RetireNumbers.write($(k),v);}persistAll();calc();estimateClaim();lastSustainability=null;mountCare({});carePanel.hidden=true;$('idSustainResult').textContent='';$('idSustainTable').textContent='';}};function downloadCSV(filename,head,data,integerCols=[0]){const csv=RetireExcel.csv(head,data,integerCols);const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();globalThis.RetireAnalytics?.track('csv_download','id');a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}$('idExcel').onclick=()=>{if(rows.length){RetireExcel.download('RetireAsia-ID-forecast.xlsx',headers,rows.map(r=>cols.map(k=>r[k])),[0,1,2,11]);globalThis.RetireAnalytics?.track('xlsx_download','id')}};$('idExport').onclick=()=>{if(!rows.length)return;downloadCSV('RetireAsia-ID-forecast.csv',headers,rows.map(r=>cols.map(k=>r[k])),[0,1,2,11])};calc();const claimFields=['jhtClaimBalance','jhtMembershipMonths','jhtClaimType','jhtPreviouslyClaimed'];function estimateClaim(){try{const result=BPJS.jhtPartialClaim({balance:RetireNumbers.read($(claimFields[0])),membershipMonths:RetireNumbers.read($(claimFields[1])),claimType:$(claimFields[2]).value,previouslyClaimed:$(claimFields[3]).checked});$('jhtClaimResult').textContent=result.eligible?'Maximum illustrative withdrawal: Rp '+Math.round(result.maximumAmount).toLocaleString('id-ID')+' · Remaining balance: Rp '+Math.round(result.remainingBalance).toLocaleString('id-ID')+'. '+result.reason:result.reason;}catch(e){$('jhtClaimResult').textContent=e.message;}}$('jhtClaimCalculate').onclick=()=>{estimateClaim();persistAll()};for(const k of claimFields)$(k).addEventListener('change',persistAll);estimateClaim();
const sustainabilityFields=['idRetSavings','idRetExpense','idRetPension','idRetInflation','idRetReturn','idRetYears'];let lastSustainability=null,careBaseline=null;const carePrefix='id_main_',careParent=$('idSustainCalculate').parentNode;const mountCare=state=>{$(carePrefix+'healthcare')?.remove();RetireHealthcare.renderCare(careParent,state,'id',isID?'id':'en','IDR',carePrefix);};mountCare(saved);const carePanel=document.createElement('div'),careAnchor=document.createElement('div');carePanel.id='idCareComparison';carePanel.append(careAnchor);$('idSustainTable').before(carePanel);carePanel.hidden=true;

/* V2.4 Statutory Transfer Guard */
function statutoryTransferValid(){
  let transfer;
  try{
    transfer=JSON.parse(localStorage.getItem(
      'retireasia-v24-transfer-id'
    )||'null');
  }catch{
    return false;
  }
  if(!transfer)return true;
  const p=globalThis.RetireIDProjection;
  return !!p&&transfer.projection===JSON.stringify(p);
}
$('idSustainCalculate').onclick=()=>{lastSustainability=null;$('idSustainTable').textContent='';try{
if(!statutoryTransferValid()){
  /* V2.4 Remove invalid sustainability comparisons */
  document.getElementById('idCalculator')
    ?.querySelectorAll('[data-return-graph]')
    .forEach(panel=>panel.remove());

  carePanel.hidden=true;
  careAnchor.replaceChildren();
  if(careAnchor.nextElementSibling?.matches('[data-return-graph]')){
    careAnchor.nextElementSibling.remove();
  }

  const result=$('idSustainResult');
  result.nextElementSibling?.matches('[data-return-graph]')&&
    result.nextElementSibling.remove();

  careBaseline=null;
  $('idSustainResult').textContent='';
  throw Error(isID
    ?'Konfirmasi ulang manfaat pensiun diperlukan.'
    :'Statutory benefits require reconfirmation.');
}
const inputs={savings:RetireNumbers.read($(sustainabilityFields[0])),monthlyExpense:RetireNumbers.read($(sustainabilityFields[1])),monthlyPension:RetireNumbers.read($(sustainabilityFields[2])),annualInflation:RetireNumbers.read($(sustainabilityFields[3])),annualReturn:RetireNumbers.read($(sustainabilityFields[4])),years:RetireNumbers.read($(sustainabilityFields[5]))};const care=RetireHealthcare.readCare(carePrefix);inputs.healthcare=care.healthcareEnabled?care.healthcare:null;inputs.retirementAge=RetireNumbers.read($('id_age'))+RetireNumbers.read($('id_years'));const result=BPJS.retirementSustainability(inputs),zero=BPJS.retirementSustainability({...inputs,annualReturn:0});const points=q=>[[0,inputs.savings],...q.rows.map(a=>[a.year,a.balance])];const bm=isID;globalThis.RetireReturnGraph?.($('idSustainResult'),[{label:inputs.annualReturn+'%',points:points(result),shortfall:result.depletedAtYears},{label:'0%',points:points(zero),shortfall:zero.depletedAtYears}],{title:bm?'Saldo dana pensiun (IDR) menurut tahun':'Retirement savings (IDR) by year',
calendar:{
  currency:'IDR',
  origin:0,
  baseYear:new Date().getFullYear()+RetireNumbers.read($('id_years'))
},shortfall:bm?'Dana habis (tahun)':'Depletion (years)',none:bm?'Tidak tercapai':'Not reached'});carePanel.hidden=!care.healthcareEnabled;careBaseline=null;if(care.healthcareEnabled){careBaseline=BPJS.retirementSustainability({...inputs,healthcare:{...care.healthcare,careCost:0,careBenefit:0}});const c=RetireHealthcare.careLabels('id',isID?'id':'en');globalThis.RetireReturnGraph(careAnchor,[{label:c[14],points:points(result),shortfall:result.depletedAtYears},{label:c[15],points:points(careBaseline),shortfall:careBaseline.depletedAtYears}],{title:c[16]+' (IDR)',
calendar:{
  currency:'IDR',
  origin:0,
  baseYear:new Date().getFullYear()+RetireNumbers.read($('id_years'))
},none:isID?'Tidak tercapai':'Not reached',shortfall:isID?'Dana habis':'Depletion'});}lastSustainability=result;persistAll();$('idSustainResult').textContent=result.depletedAtYears===null
 ?(isID?'Tabungan tetap positif selama periode proyeksi. Saldo akhir: Rp ':'Savings remain positive throughout the selected period. Ending balance: Rp ')+Math.round(result.endingBalance).toLocaleString('id-ID')+'.'
 :(isID?'Estimasi dana habis: ':'Estimated savings depletion: ')+result.depletedAtYears.toFixed(1)+(isID?' tahun. Saldo akhir: Rp ':' years. Ending balance: Rp ')+Math.round(result.endingBalance).toLocaleString('id-ID')+'.';$('idSustainTable').innerHTML='<table><thead><tr>'+(isID
 ?['Tahun','Saldo (IDR)','Pengeluaran tahunan','Pensiun tahunan','Kekurangan dana tahunan']
 :['Year','Balance (IDR)','Annual expense','Annual pension','Annual shortfall']
 ).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+result.rows.map(r=>'<tr><td>'+r.year+'</td><td>'+Math.round(r.balance).toLocaleString('id-ID')+'</td><td>'+Math.round(r.annualExpense).toLocaleString('id-ID')+'</td><td>'+Math.round(r.annualPension).toLocaleString('id-ID')+'</td><td>'+Math.round(r.annualShortfall).toLocaleString('id-ID')+'</td></tr>').join('')+'</tbody></table>';}catch(e){$('idSustainResult').textContent=e.message;}};for(const k of sustainabilityFields)$(k).addEventListener('change',persistAll);

{
  let timer;
  const schedule=()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      const fields=sustainabilityFields.map(k=>$(k));
      if(fields.some(e=>!e.validity.valid))return;
      $('idSustainCalculate').click();
    },300);
  };

  for(const k of sustainabilityFields){
    $(k).addEventListener('input',schedule);
    $(k).addEventListener('change',schedule);
  }

  document.addEventListener('input',e=>{
    if(e.target.id?.startsWith(carePrefix))schedule();
  });

  document.addEventListener('change',e=>{
    if(e.target.id?.startsWith(carePrefix))schedule();
  });
}
$('idSustainExcel').onclick=()=>{if(!statutoryTransferValid())return;if(lastSustainability)RetireExcel.download('RetireAsia-ID-sustainability.xlsx',[...(isID
 ?['Tahun','Saldo (IDR)','Pengeluaran tahunan (IDR)','Pensiun tahunan (IDR)','Kekurangan dana tahunan (IDR)']
 :['Year','Balance (IDR)','Annual expense (IDR)','Annual pension (IDR)','Annual shortfall (IDR)']),...(careBaseline?[RetireHealthcare.careLabels('id',isID?'id':'en')[15]+' (IDR)']:[])],lastSustainability.rows.map(r=>[r.year,r.balance,r.annualExpense,r.annualPension,r.annualShortfall,...(careBaseline?[careBaseline.rows[r.year-1].balance]:[])]),[0]);if(lastSustainability)globalThis.RetireAnalytics?.track('xlsx_download','id');};$('idSustainExport').onclick=()=>{if(!statutoryTransferValid())return;if(!lastSustainability)return;downloadCSV('RetireAsia-ID-sustainability.csv',[...(isID
 ?['Tahun','Saldo (IDR)','Pengeluaran tahunan (IDR)','Pensiun tahunan (IDR)','Kekurangan dana tahunan (IDR)']
 :['Year','Balance (IDR)','Annual expense (IDR)','Annual pension (IDR)','Annual shortfall (IDR)']),...(careBaseline?[RetireHealthcare.careLabels('id',isID?'id':'en')[15]+' (IDR)']:[])],lastSustainability.rows.map(r=>[r.year,r.balance,r.annualExpense,r.annualPension,r.annualShortfall,...(careBaseline?[careBaseline.rows[r.year-1].balance]:[])]));};
const translations={age:'Usia pada awal 2026',birthMonth:'Bulan lahir (1=Jan, 12=Des)',years:'Lama proyeksi (hingga usia 65)',wage:'Upah bulanan yang memenuhi syarat (IDR)',growth:'Kenaikan upah tahunan (%)',jhtBalance:'Saldo awal JHT (IDR)',jhtReturn:'Asumsi hasil pengembangan JHT (%)',jpBalance:'Akumulasi awal iuran JP (IDR)',jpReturn:'Asumsi hasil pengembangan JP (%)',months:'Jumlah bulan iuran JP sebelumnya',historicalWage:'Rata-rata upah bulanan terindeks sebelumnya (IDR)',ceiling:'Batas upah JP 2026 menurut BPJS (IDR)',ceilingGrowth:'Asumsi kenaikan batas upah mendatang (%)',indexation:'Asumsi indeksasi upah (%)',benefitGrowth:'Asumsi kenaikan batas manfaat (%)',gapMonthsPerYear:'Bulan tanpa iuran per tahun proyeksi (bulan awal)',title:'Kalkulator BPJS Ketenagakerjaan — JHT & JP',calc:'Hitung',reset:'Atur ulang input Indonesia',forecast:'Proyeksi tahunan (IDR)',export:'Ekspor CSV proyeksi',claim:'Estimasi pencairan sebagian JHT',sustain:'Estimasi keberlanjutan dana pensiun',sustainCalc:'Hitung keberlanjutan dana pensiun',sustainExport:'Ekspor CSV keberlanjutan',claimButton:'Hitung estimasi pencairan sebagian',save:'Input disimpan di perangkat ini.'};const staticPairs=[['h2','Indonesia BPJS — JHT & JP','Kalkulator BPJS Ketenagakerjaan — JHT & JP'],['small','Projected JHT savings','Proyeksi saldo JHT'],['label','JHT balance (IDR)','Saldo JHT (IDR)'],['label','JHT membership (months)','Masa kepesertaan JHT (bulan)'],['label','Claim purpose','Tujuan pencairan'],['label',' I have previously made a partial JHT claim',' Saya pernah mencairkan sebagian JHT'],['option','Retirement preparation — up to 10%','Persiapan pensiun — hingga 10%'],['option','Housing — up to 30%','Perumahan — hingga 30%'],['label','Retirement savings (IDR)','Tabungan pensiun (IDR)'],['label','Monthly retirement expenses (IDR)','Pengeluaran pensiun bulanan (IDR)'],['label','Estimated monthly pension (IDR)','Estimasi pensiun bulanan (IDR)'],['label','Annual inflation (%)','Inflasi tahunan (%)'],['label','Annual investment return (%)','Imbal hasil investasi tahunan (%)'],['label','Projection years','Lama proyeksi (tahun)']];staticPairs.push(...[["p", "Optional estimate of the statutory maximum for eligible participants. A partial benefit generally requires at least 10 years of membership and may be claimed only once.", "Estimasi batas maksimum sesuai peraturan bagi peserta yang memenuhi syarat. Pencairan sebagian umumnya mensyaratkan masa kepesertaan minimal 10 tahun dan hanya dapat dilakukan sekali."], ["p", "This is an eligibility and maximum-amount illustration, not claim approval. Housing claims have additional bank and documentary requirements. A claim may affect tax on a later withdrawal. Verify current requirements with BPJS before applying.", "Ini adalah ilustrasi kelayakan dan batas maksimum, bukan persetujuan klaim. Klaim perumahan memerlukan persyaratan bank dan dokumen tambahan. Klaim dapat memengaruhi pajak pencairan berikutnya. Periksa persyaratan terkini BPJS sebelum mengajukan klaim."], ["p", "Illustrative drawdown model combining savings, monthly expenses and estimated monthly pension. It is separate from the statutory BPJS benefit calculation.", "Model penarikan dana ilustratif yang menggabungkan tabungan, pengeluaran bulanan dan estimasi pensiun bulanan. Perhitungan ini terpisah dari manfaat resmi BPJS."], ["p", "Assumes monthly pension and expenses both rise at the entered inflation rate. Constant annual effective investment return is converted to a monthly rate. No tax, healthcare shocks, survivor benefits or investment volatility modelled.", "Pensiun dan pengeluaran bulanan diasumsikan naik sesuai inflasi yang dimasukkan. Imbal hasil efektif tahunan dikonversi menjadi imbal hasil bulanan. Pajak, biaya kesehatan tak terduga, manfaat ahli waris dan volatilitas investasi tidak dimodelkan."], ["p", "Illustrative gross salaried-worker projection beginning January 2026. JHT savings incorporate entered contribution gaps and assume no withdrawals. JP uses month-by-month age transitions, stops contributions at the assumed statutory retirement age, and estimates benefits using input wage history and indexation. The 2026 wage ceiling uses the published BPJS figure; future rates, limits and returns are assumptions. JP accumulation is only a hypothetical lump-sum alternative, not additional to a monthly pension. No survivor, disability or tax calculations. The partial JHT estimator is separate from the core forecast. Not an official BPJS quote. Local data is not encrypted.", "Proyeksi ilustratif pekerja penerima upah mulai Januari 2026. Proyeksi JHT memperhitungkan jeda iuran yang dimasukkan, tanpa pencairan. JP menggunakan perubahan usia bulanan, menghentikan iuran pada usia pensiun yang diasumsikan, dan memperkirakan manfaat berdasarkan riwayat upah serta indeksasi. Batas upah 2026 menggunakan angka publikasi BPJS; tarif, batas dan imbal hasil masa depan merupakan asumsi. Akumulasi JP hanya alternatif pembayaran sekaligus hipotetis, bukan tambahan pensiun bulanan. Manfaat ahli waris, disabilitas dan pajak tidak dihitung. Estimasi pencairan JHT terpisah dari proyeksi utama. Bukan kutipan resmi BPJS. Data lokal tidak dienkripsi."]]);function translateStatic(id){for(const [selector,en,indo] of staticPairs){for(const el of $('idCalculator').querySelectorAll(selector)){for(const n of el.childNodes){if(n.nodeType===3&&n.textContent.trim()===(id?en:indo).trim())n.textContent=id?indo:en;}}}}const idLabels=Object.keys(defs);function setLanguage(id){const care=RetireHealthcare.readCare(carePrefix);isID=id;mountCare(care);carePanel.hidden=true;translateStatic(id);const btn=$('idLanguageToggle');btn.textContent=id?'English':'Bahasa Indonesia';btn.setAttribute('aria-pressed',String(id));$('idForm').querySelector('button[type=submit]').textContent=id?translations.calc:'Calculate';$('idReset').textContent=id?translations.reset:'Reset Indonesia inputs';$('idExport').textContent=id?translations.export:'Export forecast CSV';$('jhtClaimCalculate').textContent=id?translations.claimButton:'Estimate partial withdrawal';$('idSustainCalculate').textContent=id?translations.sustainCalc:'Calculate retirement sustainability';$('idSustainExport').textContent=id?translations.sustainExport:'Export sustainability CSV';const labelsNow=$('idInputs').querySelectorAll('label');idLabels.forEach((k,i)=>{if(labelsNow[i])labelsNow[i].firstChild.textContent=id?translations[k]:labels[i]});const sectionHeadings=$('idCalculator').querySelectorAll('h2');if(sectionHeadings[0])sectionHeadings[0].textContent=id?translations.title:'Indonesia BPJS — JHT & JP';if(sectionHeadings[1])sectionHeadings[1].textContent=id?translations.forecast:'Annual forecast (IDR)';if(sectionHeadings[2])sectionHeadings[2].textContent=id?translations.claim:'JHT partial withdrawal estimator';if(sectionHeadings[3])sectionHeadings[3].textContent=id?translations.sustain:'Retirement sustainability estimator';$('idStatus').textContent=id?translations.save:'Inputs are saved locally when supported.';headers=id?['Tahun','Usia akhir tahun','Bulan lahir','Saldo JHT (IDR)','Akumulasi iuran JHT pekerja (IDR)','Akumulasi iuran JHT pemberi kerja (IDR)','Hasil pengembangan JHT tahunan (IDR)','Akumulasi JP ilustratif (IDR)','Akumulasi iuran JP pekerja (IDR)','Akumulasi iuran JP pemberi kerja (IDR)','Hasil pengembangan JP tahunan (IDR)','Bulan iuran JP','Rata-rata upah terindeks (IDR)','Estimasi pensiun bulanan (IDR)','Alternatif sekaligus JP (IDR)']:['Year','Age at year end','Birthday month','JHT balance (IDR)','JHT employee cumulative (IDR)','JHT employer cumulative (IDR)','JHT annual growth (IDR)','JP illustrative accumulation (IDR)','JP employee cumulative (IDR)','JP employer cumulative (IDR)','JP annual growth (IDR)','JP contribution months','Indexed average wage (IDR)','Monthly pension estimate (IDR)','JP lump sum alternative (IDR)'];calc();estimateClaim();$('idSustainCalculate').click();} $('idLanguageToggle').onclick=()=>setLanguage(!isID);})();
