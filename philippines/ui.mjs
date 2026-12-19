const optionalAssets=new Set(["capital","monthly","pension","statutory","bankBalance","bankMonthly","bankRate","unitTrustBalance","unitTrustMonthly","unitTrustRate","sharesBalance","sharesMonthly","sharesRate"]);
import {workbook} from './xlsx.mjs';
import {parseMoney,formatMoney,annual} from './features.mjs';
import {dashboard} from './dashboard.mjs';
const labels={profile:['Employment category','Uri ng trabaho'],salary:['Monthly salary','Buwanang sahod'],age:['Current age','Kasalukuyang edad'],retire:['Retirement age','Edad ng pagreretiro'],expense:['Monthly expenses today','Buwanang gastusin ngayon'],capital:['Other liquid investments today (exclude bank, funds and stocks)','Iba pang likidong pamumuhunan (huwag isama ang bangko, pondo at sapi)'],monthly:['Other monthly savings','Iba pang buwanang ipon'],rate:['Annual return (%)','Taunang tubo (%)'],inflation:['Inflation (%)','Implasyon (%)'],pension:['Estimated monthly pension (manual)','Tinatayang buwanang pensiyon (manwal)'],amc:['Applicable GSIS average compensation','Naaangkop na karaniwang sahod sa GSIS'],service:['Service years at retirement','Taon ng serbisyo sa pagreretiro'],option:['GSIS payment option','Paraan ng bayad ng GSIS'],statutory:['Separate statutory savings at retirement','Hiwalay na ipon sa pagreretiro']};
Object.assign(labels,{autoSSS:['Automatic base SSS pension (1=yes, 0=no)','Awtomatikong batayang pensiyon ng SSS (1=oo, 0=hindi)'],amsc:['GSIS average compensation','Karaniwang sahod sa GSIS'],sssYears:['SSS credited years at retirement','Taon ng serbisyo sa SSS'],sssMonths:['SSS contribution months at retirement','Buwan ng kontribusyon sa SSS'],autoSavings:['Project statutory savings (1=yes, 0=no)','Tantiyahin ang itinakdang ipon (1=oo, 0=hindi)'],pagOpening:['Pag-IBIG opening balance','Panimulang ipon sa Pag-IBIG'],pagRate:['Pag-IBIG annual return (%)','Taunang tubo sa Pag-IBIG (%)'],mpOpening:['MP2 opening balance','Panimulang ipon sa MP2'],mpMonthly:['MP2 monthly deposit','Buwanang hulog sa MP2'],mpRate:['MP2 annual return (%)','Taunang tubo sa MP2 (%)'],boostOpening:['Pension Booster opening balance','Panimulang ipon sa Pension Booster'],boostRate:['Pension Booster annual return (%)','Taunang tubo sa Pension Booster (%)'],sssAMSC:['SSS average monthly salary credit','Karaniwang buwanang salary credit sa SSS']});
const defaults={profile:'private',salary:35000,age:35,retire:60,expense:20000,capital:100000,monthly:5000,rate:4,inflation:3,pension:0,amc:40000,service:25,option:2,statutory:0,autoSSS:0,sssYears:25,sssMonths:300,sssAMSC:20000,autoSavings:0,pagOpening:0,pagRate:5,mpOpening:0,mpMonthly:0,mpRate:5,boostOpening:0,boostRate:4};
for(const [k,en,fil] of [['bank','Bank savings','Ipon sa bangko'],['unitTrust','Unit trusts','Mga pondong pamumuhunan'],['shares','Stocks and shares','Mga sapi']]){for(const [suffix,a,b] of [['Balance','balance','balanse'],['Monthly','monthly addition','buwanang dagdag'],['Rate','annual return (%)','taunang tubo (%)']]){labels[k+suffix]=[en+' — '+a,fil+' — '+b];defaults[k+suffix]=0;}}
const choices={profile:[['private','Private sector','Pribadong sektor'],['government','Government','Pamahalaan'],['self','Self-employed','Sariling hanapbuhay'],['ofw','OFW','OFW']],option:[['1','60-month lump sum','60 buwang lump sum'],['2','18-month lump sum','18 buwang lump sum']]};
const $=id=>document.getElementById(id);let values={...defaults};try{const saved=JSON.parse(localStorage.getItem("retireasia-ph32")||"null");if(saved)for(const k of Object.keys(defaults))if(typeof saved[k]===typeof defaults[k])values[k]=saved[k];}catch{} const save=()=>{try{localStorage.setItem("retireasia-ph32",JSON.stringify(values));}catch{}}; const money=new Set(["sssAMSC","pagOpening","mpOpening","mpMonthly","boostOpening","salary","expense","capital","monthly","pension","amc","statutory"]);for(const k of ['bank','unitTrust','shares'])for(const s of ['Balance','Monthly'])money.add(k+s);const tr=(a,b)=>$('lang').value==='fil'?b:a;const fmt=n=>n.toLocaleString('en-PH',{style:'currency',currency:'PHP'});
const track=event=>{try{window.parent.RetireAnalytics?.track(event,'ph')}catch{}};
let exportRows=null;function invalidate(){document.querySelector('[data-v24-proportional]')?.remove();
  globalThis.RetirePHProjection=null;
  document.dispatchEvent(
    new CustomEvent('retireasia:ph-projection',{
      detail:null
    })
  );
document.getElementById('v24PhAccum')?.remove();$('wealthHero').hidden=true;exportRows=null;$('export').disabled=true;$('forecast').replaceChildren();} function render(){invalidate(); $('fields').replaceChildren();for(const [k,l] of Object.entries(labels)){if((['autoSSS','sssYears','sssMonths','sssAMSC'].includes(k)&&values.profile!=='private')||(['amc','service','option'].includes(k)&&values.profile!=='government')||(k==='pension'&&values.profile==='government')||(k==='salary'&&values.profile!=='private'))continue;if(!Object.hasOwn(defaults,k))continue;const label=document.createElement('label');label.textContent=tr(...l);const el=document.createElement(choices[k]?'select':'input');el.name=k;el.id='ph-'+k;if(choices[k])for(const [v,a,b] of choices[k])el.add(new Option(tr(a,b),v));else{el.type=money.has(k)?'text':'number';if(money.has(k))el.inputMode='decimal';el.step='any';el.required=true;}el.value=money.has(k)?formatMoney(values[k]):values[k];el.oninput=()=>el.setCustomValidity('');el.onchange=()=>{track('calculator_started');try{values[k]=choices[k]&&k==='profile'?el.value:optionalAssets.has(k)&&el.value.trim()===''?0:money.has(k)?parseMoney(el.value):Number(el.value);el.setCustomValidity('');if(money.has(k))el.value=formatMoney(values[k]);save();}catch{el.setCustomValidity(tr('Invalid amount','Hindi wastong halaga'));return;}invalidate();$('out').textContent='';if(k==='profile')render();};if(money.has(k))RetireNumbers.attach(el);if(optionalAssets.has(k))RetireNumbers.optional(el);label.append(el);$('fields').append(label);} $('export').textContent=tr('Export Excel','I-export sa Excel');$('reset').textContent=tr('Reset Philippines inputs','I-reset ang Pilipinas');$('calc').textContent=tr('Calculate','Kalkulahin');$('out').textContent=tr('Scenario estimates only. Enter each asset once. Exclude projected Pag-IBIG, MP2 and Pension Booster balances from separate manual savings. The common annual return applies after retirement.','Tantiya lamang. Isang beses lamang ilagay ang bawat asset. Huwag isama muli ang tinantiyang Pag-IBIG, MP2 at Pension Booster sa hiwalay na ipon. Iisang taunang tubo pagkatapos magretiro.');}
$('lang').onchange=()=>{document.documentElement.lang=$('lang').value;for(const el of document.querySelectorAll('[data-fil]'))el.textContent=el.dataset[$('lang').value];$('longevity-out').textContent='';render();};$('form').onsubmit=e=>{e.preventDefault();invalidate();try{const r=dashboard(values);
  globalThis.RetirePHProjection={
    currentAge:values.age,
    retirementAge:values.retire,
    retirementYear:new Date().getFullYear()
      +values.retire-values.age,
    personalWealth:r.wealth,
    monthlyExpenseToday:values.expense,
    inflation:values.inflation,
    dashboard:r
  };

  document.dispatchEvent(
    new CustomEvent('retireasia:ph-projection',{
      detail:globalThis.RetirePHProjection
    })
  );

const accumulation=document.getElementById('v24PhAccum')
  ||document.createElement('div');

accumulation.id='v24PhAccum';
$('wealthHero').after(accumulation);

const assetLabels={
  personal:tr('Other liquid assets','Iba pang likidong asset'),
  bank:tr('Bank savings','Ipon sa bangko'),
  unitTrust:tr('Unit trusts','Mga pondong pamumuhunan'),
  shares:tr('Stocks','Mga sapi')
};

const assetSeries=r.wealthProjection.assets.map(a=>({
  key:a.id==='personal'?'otherLiquid':a.id,
  label:assetLabels[a.id],
  points:a.forecast.map(f=>[f.month/12,f.value])
}));

globalThis.RetireFinancialChart.render(accumulation,[
  {
    key:'total',
    label:tr('Total personal wealth','Kabuuang personal na yaman'),
    points:assetSeries[0].points.map(([year],i)=>[
      year,assetSeries.reduce((sum,a)=>sum+a.points[i][1],0)
    ])
  },
  ...assetSeries
],{
  currency:'PHP',
  baseYear:new Date().getFullYear(),
  title:tr('Projected personal wealth','Tinatayang personal na yaman')
});

document.querySelector('[data-v24-proportional]')?.remove();

if(r.rows.length){
  const openingAssets=Object.fromEntries(
    r.wealthProjection.assets.map(a=>[
      a.id==='personal'?'otherLiquid':a.id,
      a.value
    ])
  );

  const retirementRows=[
    {year:0,balance:r.rows[0].opening},
    ...r.rows.map(x=>({
      year:(x.month+1)/12,
      balance:x.balance
    }))
  ];

  const projection=globalThis.RetirePHProjection;
  const baseYear=projection
    &&Number.isFinite(projection.currentAge)
    &&Number.isFinite(projection.retirementAge)
    ?new Date().getFullYear()
      +projection.retirementAge-projection.currentAge
    :new Date().getFullYear()
      +r.wealthProjection.assets[0].forecast.at(-1).month/12;

  globalThis.RetireProportionalChart(
    $('forecast'),retirementRows,openingAssets,{
      currency:'PHP',
      baseYear:Math.floor(baseYear),
      lang:document.documentElement.lang
    }
  );
}
$('wealthValue').textContent=fmt(r.wealth);$('wealthHero').hidden=false;const table=document.createElement('table');exportRows=[[tr('Age','Edad'),tr('Income','Kita'),tr('Expenses','Gastusin'),tr('Shortfall','Kakulangan'),tr('Balance','Balanse')],...annual(r.rows)];for(const row of exportRows){const line=table.insertRow();for(const [i,v] of row.entries())line.insertCell().textContent=typeof v==='number'&&i>0?fmt(v):v;} $('forecast').replaceChildren(table);$('export').disabled=false;track('calculation_completed');$('out').textContent=[...(r.sss?[tr('SSS base pension','Batayang pensiyon ng SSS')+': '+fmt(r.sss.pension)]:[]),...(r.savings?Object.entries(r.savings).map(([k,v])=>({regular:'Pag-IBIG',mp2:'MP2',booster:'Pension Booster'}[k]||k)+': '+fmt(v)):[]),tr('Personal wealth','Personal na yaman')+': '+fmt(r.wealth),tr('First funding shortfall age','Edad sa unang kakulangan')+': '+(r.firstShortfall?.toFixed(2)??tr('None through 95','Wala hanggang 95')),tr('Balance at age 95','Balanse sa edad 95')+': '+fmt(r.balance),...(r.gsis?[tr('GSIS eligible','Kwalipikado sa GSIS')+': '+(r.gsis.eligible?tr('Yes','Oo'):tr('No','Hindi'))]:[])].join('\n');}catch{document.querySelector('[data-v24-proportional]')?.remove(); $('out').textContent=tr('Check input values.','Suriin ang mga inilagay na halaga.');}};render();

$('reset').onclick=()=>{values={...defaults};try{localStorage.removeItem('retireasia-ph32')}catch{} $('forecast').replaceChildren();$('longevity').reset();$('longevity-out').textContent='';render();};

$('export').onclick=()=>{if(!exportRows)return;track('xlsx_download');const url=URL.createObjectURL(new Blob([workbook(exportRows)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download='RetirePH-forecast.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};


/* V2.4 Automatic Calculation */
{
  const form=$('form');
  let timer;

  function schedule(){
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(form.checkValidity())form.requestSubmit();
    },300);
  }

  form.addEventListener('change',e=>{
    if(e.target.matches('input,select'))schedule();
  });

  form.addEventListener('input',e=>{
    clearTimeout(timer);
    invalidate();

    const el=e.target;
    const k=el.name;

    if(!Object.hasOwn(defaults,k))return;
    if(choices[k])return;

    try{
      const raw=el.value.trim();

      if(raw===''&&!optionalAssets.has(k)){
        return;
      }

      const value=raw===''?0:
        money.has(k)?parseMoney(raw):Number(raw);

      if(!Number.isFinite(value)){
        throw new Error('Invalid input');
      }

      values[k]=value;
      el.setCustomValidity('');
      save();
      schedule();

    }catch{
      el.setCustomValidity(
        tr('Invalid amount','Hindi wastong halaga')
      );
    }
  });

  form.addEventListener('submit',()=>{
    clearTimeout(timer);
  },true);

  $('reset').addEventListener('click',schedule);
  $('lang').addEventListener('change',schedule);
  schedule();
}


/* V2.4 Philippines CSV Export */
{
  const csv=document.createElement('button');
  csv.id='phCsv';
  csv.type='button';

  $('export').after(csv);

  function refreshCSV(){
    csv.textContent=tr(
      'Export CSV (.csv)',
      'I-export ang CSV (.csv)'
    );

    csv.disabled=!exportRows;
  }

  csv.addEventListener('click',()=>{
    if(!exportRows)return;

    const cell=value=>'"'+
      String(value??'').replaceAll('"','""')+'"';

    const data=exportRows.map(
      row=>row.map(cell).join(',')
    ).join('\r\n');

    const url=URL.createObjectURL(
      new Blob(['\uFEFF',data],{
        type:'text/csv;charset=utf-8'
      })
    );

    const a=document.createElement('a');
    a.href=url;
    a.download='RetirePH-forecast.csv';
    a.click();

    track('csv_download');
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });

  new MutationObserver(refreshCSV).observe(
    $('export'),{
      attributes:true,
      attributeFilter:['disabled']
    }
  );

  $('lang').addEventListener('change',refreshCSV);
  refreshCSV();
}
