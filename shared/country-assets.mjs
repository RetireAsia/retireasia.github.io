import {ASSET_KEYS,projectAssets} from './assets.mjs';
import {compareDrawdown} from './drawdown.mjs';
import {renderCare,readCare,careLabels} from './healthcare-ui.mjs';
const $=id=>document.getElementById(id);
for(const cfg of [{code:'sg',currency:'SGD',years:'sg_years',expense:'sgRet_expense',income:'sgRet_pension',inflation:'sgRet_inflation',horizon:'sgRet_years',age:'sgRet_age',pensionAge:'sgRet_pensionAge',growth:'sgRet_pensionGrowth'},{code:'id',currency:'IDR',years:'id_years',expense:'idRetExpense',income:'idRetPension',inflation:'idRetInflation',horizon:'idRetYears'}]){
 const root=$(cfg.code+'MultiAssets'),key='retireasia-'+cfg.code+'-assets-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}let rows=[],exportHeaders=[];
 const names=['Cash in bank','Unit trusts','Stocks and shares','Other liquid assets'];const dict={'Additional liquid assets':'Aset likuid tambahan','Enter only assets outside statutory accounts. This separate scenario replaces, rather than adds to, the existing accessible savings input. Do not add the two scenario totals. Enter each asset once. No automatic CPF or BPJS lump sum is included.':'Masukkan hanya aset di luar rekening wajib. Skenario ini menggantikan, bukan menambah, input tabungan yang dapat diakses. Jangan jumlahkan hasil kedua skenario. Masukkan setiap aset satu kali. Pencairan sekaligus BPJS tidak dimasukkan otomatis.','Cash in bank':'Tabungan bank','Unit trusts':'Reksa dana','Stocks and shares':'Saham','Other liquid assets':'Aset likuid lainnya','Current value (IDR)':'Nilai saat ini (IDR)','Monthly addition (IDR)':'Tambahan bulanan (IDR)','Annual growth (%)':'Pertumbuhan tahunan (%)','Calculate asset scenario':'Hitung skenario aset','Reset additional assets':'Atur ulang aset tambahan','Projected liquid assets at retirement':'Proyeksi aset likuid saat pensiun','Annual liquid asset forecast':'Proyeksi aset likuid tahunan','Export asset Excel':'Ekspor aset Excel','Export asset CSV':'Ekspor aset CSV','Year':'Tahun','Total liquid assets':'Total aset likuid','Cumulative shortfall':'Kekurangan kumulatif','Without returns':'Tanpa imbal hasil','With returns':'Dengan imbal hasil','Liquid assets (IDR)':'Aset likuid (IDR)','First shortfall':'Kekurangan pertama','Not reached':'Tidak tercapai','Check inputs':'Periksa input'};const tr=s=>cfg.code==='id'&&$('idLanguageToggle').getAttribute('aria-pressed')==='true'?(dict[s]||s):s;
 root.innerHTML='<h3>Additional liquid assets</h3><p>Enter only assets outside statutory accounts. This separate scenario replaces, rather than adds to, the existing accessible savings input. Do not add the two scenario totals. Enter each asset once. No automatic CPF or BPJS lump sum is included.</p><div data-fields></div><button type="button" data-calc>Calculate asset scenario</button><button type="button" data-reset>Reset additional assets</button><div class="hero"><small>Projected liquid assets at retirement</small><strong data-total></strong></div><div data-result></div><div><div data-chart></div></div><details><summary>Annual liquid asset forecast</summary><div class="scroll" data-table></div></details><button type="button" data-excel>Export asset Excel</button><button type="button" data-csv>Export asset CSV</button>';
 const q=s=>root.querySelector(s),fields=q('[data-fields]');for(const [i,k] of ASSET_KEYS.entries()){const group=document.createElement('fieldset');group.innerHTML='<legend>'+names[i]+'</legend><div class="fields"></div>';for(const [prop,label,min] of [['balance','Current value ('+cfg.currency+')',0],['monthlySaving','Monthly addition ('+cfg.currency+')',0],['annualReturn','Annual growth (%)',-99.99]]){const l=document.createElement('label');l.textContent=label;const e=document.createElement('input');Object.assign(e,{type:'number',min,step:'any',value:Number.isFinite(saved[k]?.[prop])?saved[k][prop]:0});e.dataset.asset=k;e.dataset.prop=prop;if(prop!=='annualReturn'){RetireNumbers.attach(e);RetireNumbers.optional(e);}l.append(e);group.lastElementChild.append(l);}fields.append(group);}
 const prefix=cfg.code+'_asset_',careLang=()=>cfg.code==='id'&&$('idLanguageToggle').getAttribute('aria-pressed')==='true'?'id':'en';const mountCare=state=>{root.querySelector('#'+prefix+'healthcare')?.remove();renderCare(fields,state,cfg.code,careLang(),cfg.currency,prefix);};mountCare(saved);
 const headers=['Year',...names,'Total liquid assets','Cumulative shortfall','Without returns'];const translate=()=>{if(cfg.code!=='id')return;for(const e of root.querySelectorAll('h3,p,legend,label,button,small,summary')){if(e.closest('[data-return-graph]'))continue;const n=[...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!n)continue;if(!e.dataset.assetEnglish)e.dataset.assetEnglish=n.textContent;n.textContent=tr(e.dataset.assetEnglish);}};const fmt=n=>n.toLocaleString(cfg.code==='sg'?'en-SG':'id-ID',{maximumFractionDigits:0});
 function calculate(){translate();rows=[];q('[data-table]').replaceChildren();q('[data-chart]').replaceChildren();try{const assets=Object.fromEntries(ASSET_KEYS.map(k=>[k,Object.fromEntries([...fields.querySelectorAll('[data-asset="'+k+'"]')].map(e=>{if(!e.validity.valid)throw Error('Check asset inputs');return [e.dataset.prop,e.value.trim()===''?0:RetireNumbers.read(e)];}))]));const read=id=>RetireNumbers.read($(id));const projection=projectAssets({assets,years:read(cfg.years)});
const accumulation=root.querySelector('[data-v24-accumulation]')||document.createElement('div');
accumulation.dataset.v24Accumulation='';
q('[data-total]').after(accumulation);
globalThis.RetireFinancialChart.render(accumulation,[
 {key:'total',label:tr('Total liquid assets'),points:projection.rows.map(r=>[r.year,r.total])},
 ...ASSET_KEYS.map((k,i)=>({key:k,label:tr(names[i]),points:projection.rows.map(r=>[r.year,r.balances[k]])}))
],{currency:cfg.currency,baseYear:new Date().getFullYear(),title:tr('Projected liquid assets at retirement')});
q('[data-total]').textContent=cfg.currency+' '+fmt(projection.total);const years=read(cfg.horizon),income=read(cfg.income);const care=readCare(prefix),retirementAge=cfg.age?read(cfg.age):read('id_age')+read(cfg.years),input={...{assets:Object.fromEntries(ASSET_KEYS.map(k=>[k,{balance:projection.balances[k],annualReturn:assets[k].annualReturn}])),years,monthlyExpense:read(cfg.expense),monthlyIncome:income,incomeStartMonths:cfg.age?Math.max(0,(read(cfg.pensionAge)-read(cfg.age))*12):0,incomeElapsedMonths:cfg.age?Math.max(0,(read(cfg.age)-read(cfg.pensionAge))*12):0,incomeGrowth:cfg.growth?read(cfg.growth):read(cfg.inflation),annualExpenseSteps:true,inflation:read(cfg.inflation)},retirementAge,healthcare:care.healthcareEnabled?care.healthcare:null};const result=compareDrawdown(input),baseline=care.healthcareEnabled?compareDrawdown({...input,healthcare:{...care.healthcare,careCost:0,careBenefit:0}}).withReturn:null;const w=result.withReturn,z=result.withoutReturn;q('[data-result]').textContent=cfg.code==='id'&&$('idLanguageToggle').getAttribute('aria-pressed')==='true'?(w.firstShortfall===null?'Dana mencukupi setidaknya '+years+' tahun':'Kekurangan pertama setelah '+w.monthsFunded+' bulan')+' · Pensiun naik setiap tahun sesuai inflasi yang dimasukkan.':(w.firstShortfall===null?'Funded for at least '+years+' years':'First shortfall after '+w.monthsFunded+' months')+(cfg.age?' · Pension begins at the selected payout age and follows the entered annual increase.':' · Pension increases annually at the entered inflation rate.');globalThis.RetireReturnGraph?.(q('[data-chart]'),[{label:tr('With returns'),points:w.rows.map(r=>[r.year,r.total]),shortfall:w.firstShortfall===null?null:w.monthsFunded/12},{label:tr('Without returns'),points:z.rows.map(r=>[r.year,r.total]),shortfall:z.firstShortfall===null?null:z.monthsFunded/12}],{title:tr('Liquid assets ('+cfg.currency+')'),
calendar:{
  currency:cfg.currency,
  origin:0,
  baseYear:new Date().getFullYear()+read(cfg.years)
},
shortfall:tr('First shortfall'),none:tr('Not reached')});
globalThis.RetireIndividualAssetChart?.(
  q('[data-chart]'),
  w.rows,
  {
    currency:cfg.currency,
    baseYear:new Date().getFullYear()+read(cfg.years),
    lang:careLang()
  }
);
exportHeaders=[...headers.map(tr),...(baseline?[careLabels(cfg.code,careLang())[15]+' ('+cfg.currency+')']:[])];const chartParent=q('[data-chart]').parentNode;chartParent.querySelector('[data-care-scenario]')?.remove();if(baseline){const box=document.createElement('div'),anchor=document.createElement('div');box.dataset.careScenario='';box.append(anchor);chartParent.append(box);const c=careLabels(cfg.code,careLang());globalThis.RetireReturnGraph?.(anchor,[{label:c[14],points:w.rows.map(r=>[retirementAge+r.year,r.total]),shortfall:w.firstShortfall===null?null:retirementAge+w.firstShortfall/12},{label:c[15],points:baseline.rows.map(r=>[retirementAge+r.year,r.total]),shortfall:baseline.firstShortfall===null?null:retirementAge+baseline.firstShortfall/12}],{title:c[16]+' ('+cfg.currency+')',
calendar:{
  currency:cfg.currency,
  origin:retirementAge,
  baseYear:new Date().getFullYear()+read(cfg.years)
},
shortfall:tr('First shortfall'),none:tr('Not reached')});}rows=w.rows.map((r,i)=>[r.year,...ASSET_KEYS.map(k=>r.balances[k]),r.total,r.shortfall,z.rows[i].total,...(baseline?[baseline.rows[i].total]:[])]);q('[data-table]').innerHTML='<table><thead><tr>'+exportHeaders.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';try{localStorage.setItem(key,JSON.stringify({...assets,...care}));}catch{}}catch(e){q('[data-total]').textContent='Check inputs';q('[data-result]').textContent=e.message;}}
 q('[data-calc]').onclick=calculate;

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

      calculate();
    },300);
  };

  scope.addEventListener('input',schedule);
  scope.addEventListener('change',schedule);
  scope.addEventListener('submit',()=>{
    clearTimeout(timer);
  },true);
}
q('[data-reset]').onclick=()=>{for(const e of fields.querySelectorAll('[data-asset]'))RetireNumbers.write(e,0);mountCare({});calculate();};q('[data-excel]').onclick=()=>{if(rows.length)RetireExcel.download('RetireAsia-'+cfg.code.toUpperCase()+'-assets.xlsx',exportHeaders,rows,[0]);};q('[data-csv]').onclick=()=>{if(!rows.length)return;const url=URL.createObjectURL(new Blob([RetireExcel.csv(exportHeaders,rows)],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='RetireAsia-'+cfg.code.toUpperCase()+'-assets.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};if(cfg.code==='id')new MutationObserver(()=>{const care=readCare(prefix);mountCare(care);calculate()}).observe($('idLanguageToggle'),{attributes:true,attributeFilter:['aria-pressed']});calculate();
}
