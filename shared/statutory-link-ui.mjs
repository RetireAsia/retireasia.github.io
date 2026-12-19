import {
  readStatutoryProjection,combineRetirementCapital
} from './projection-link.mjs';

const $=id=>document.getElementById(id);

function mount(country){
  const sg=country==='sg';
  const savings=$(sg?'sgRet_balance':'idRetSavings');
  const pension=$(sg?'sgRet_pension':'idRetPension');

  if(!savings||!pension)return;

  const panel=document.createElement('section');

  panel.style.cssText=
    'grid-column:1/-1;padding:16px;margin:12px 0;'+
    'background:#E8F1EF;border:1px solid #D4E2DF;'+
    'border-radius:12px';


  const personal=document.createElement('input');
  personal.type='number';
  personal.min='0';
  personal.step='any';
  personal.placeholder='0';

  const personalLabel=document.createElement('label');
  const personalText=document.createElement('span');
  personalLabel.append(personalText,personal);

  const jpConfirm=document.createElement('input');
  jpConfirm.type='checkbox';

  const jpLabel=document.createElement('label');
  const jpText=document.createElement('span');
  jpLabel.append(jpConfirm,jpText);
  jpLabel.hidden=sg;

  const heading=document.createElement('h3');
  const summary=document.createElement('p');
  const notice=document.createElement('p');
  const status=document.createElement('p');

  const confirm=document.createElement('input');
  confirm.type='checkbox';

  const label=document.createElement('label');
  const labelText=document.createElement('span');
  label.append(confirm,labelText);

  const amount=document.createElement('input');
  amount.type='number';
  amount.min='0';
  amount.step='any';
  amount.placeholder='0';

  const amountLabel=document.createElement('label');
  const amountText=document.createElement('span');
  amountLabel.append(amountText,amount);
  amountLabel.hidden=!sg;

  const apply=document.createElement('button');
  apply.type='button';

  panel.append(
    heading,summary,notice,label,
    amountLabel,jpLabel,personalLabel,apply,status
  );

  const anchor=sg
    ?$('sgRetForm')
    :$('idSustainCalculate');

  anchor.before(panel);

  function refresh(){
    const p=readStatutoryProjection(country);

    confirm.checked=false;
    jpConfirm.checked=false;
    amount.value='';
    apply.disabled=true;
    status.textContent='';

    const bm=!sg&&document.documentElement.lang==='id';

    heading.textContent=bm
      ?'Manfaat pensiun yang diproyeksikan'
      :'Projected statutory retirement benefits';

    labelText.textContent=bm
      ?'Saya telah memeriksa kelayakan pencairan manfaat.'
      :'I have checked my benefit withdrawal eligibility.';

    amountText.textContent='Confirmed withdrawable CPF amount';

    personalText.textContent=bm
      ?'Tabungan pribadi di luar rekening wajib'
      :'Personal savings excluding statutory accounts';

    jpText.textContent=bm
      ?'Saya telah memeriksa kelayakan manfaat JP.'
      :'I have checked my JP benefit eligibility.';

    if(!sg){
      labelText.textContent=bm
        ?'Saya telah memeriksa kelayakan pencairan JHT.'
        :'I have checked my JHT withdrawal eligibility.';
    }

    notice.textContent=bm
      ?'Masukkan tabungan pribadi secara terpisah. Jangan masukkan saldo JHT atau JP dua kali.'
      :'Enter personal savings separately. Do not include statutory balances twice.';


    apply.textContent=bm
      ?'Gunakan manfaat yang dikonfirmasi'
      :'Use confirmed projected benefits';



    if(!p){
      summary.textContent=bm
        ?'Proyeksi belum tersedia.'
        :'Projection unavailable.';
      return;
    }

    const money=n=>new Intl.NumberFormat(
      sg?'en-SG':'id-ID',{
        style:'currency',
        currency:sg?'SGD':'IDR',
        maximumFractionDigits:0
      }
    ).format(n);

    summary.textContent=sg
      ?'Projected CPF: '+money(p.total)+
       ' | MediSave excluded: '+money(p.medicalBalance)
      :'JHT: '+money(p.unconfirmedJht)+
       ' | '+(p.pensionEligible
         ?'JP monthly pension eligible'
         :p.lumpEligible
           ?'JP lump-sum alternative eligible'
           :'JP eligibility not established');

    amount.max=sg?p.total-p.medicalBalance:0;
  }


  function updateButton(){
    apply.disabled=!(confirm.checked||
      (!sg&&jpConfirm.checked));
  }

  confirm.addEventListener('change',updateButton);
  jpConfirm.addEventListener('change',updateButton);


  apply.addEventListener('click',()=>{
    if(!confirm.checked&&(sg||!jpConfirm.checked))return;

    try{
      const p=readStatutoryProjection(
        country,
        sg?{
          withdrawalConfirmed:true,
          confirmedWithdrawable:amount.valueAsNumber
        }:{
          jhtWithdrawalConfirmed:confirm.checked,
          jpPaymentConfirmed:jpConfirm.checked
        }
      );

      if(!p)throw Error('Projection unavailable');


      const combined=combineRetirementCapital({
        personalSavings:personal.value===''?0:personal.valueAsNumber,
        statutoryCapital:p.accessible,
        statutoryPension:sg?0:p.monthlyPension
      });

      if(!window.confirm(
        'Replace the retirement savings input with '+
        'the combined personal and confirmed statutory savings?'
      ))return;

      RetireNumbers.write(savings,combined.savings);

      if(!sg&&jpConfirm.checked){
        RetireNumbers.write(pension,combined.pension);
      }

      savings.dispatchEvent(
        new Event('change',{bubbles:true})
      );

      if(!sg){
        pension.dispatchEvent(
          new Event('change',{bubbles:true})
        );
      }

      status.textContent=
        'Confirmed benefits transferred.';

      confirm.checked=false;
      apply.disabled=true;

    }catch(e){
      status.textContent=e.message;
    }
  });

  document.addEventListener(
    'retireasia:'+country+'-projection',
    refresh
  );

  refresh();
}

mount('sg');
mount('id');
