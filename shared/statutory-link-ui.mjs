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
  panel.id='v24-transfer-'+country+'-panel';

  panel.style.cssText=
    'grid-column:1/-1;padding:16px;margin:12px 0;'+
    'background:#E8F1EF;border:1px solid #D4E2DF;'+
    'border-radius:12px';


  const personal=document.createElement('input');
  personal.id='v24-transfer-'+country+'-personal';
  personal.type='number';
  personal.min='0';
  personal.step='any';
  personal.placeholder='';
  personal.required=true;

  const personalPension=document.createElement('input');
  personalPension.id='v24-transfer-'+country+'-personal-pension';
  personalPension.type='number';
  personalPension.min='0';
  personalPension.step='any';
  personalPension.required=true;

  const personalPensionLabel=document.createElement('label');
  const personalPensionText=document.createElement('span');
  personalPensionLabel.append(
    personalPensionText,personalPension
  );
  personalPensionLabel.hidden=sg;
  personalPension.disabled=sg;

  let projectionAvailable=false;
  const transferKey='retireasia-v24-transfer-'+country;
  let lastTransfer=null;

  try{
    lastTransfer=JSON.parse(
      localStorage.getItem(transferKey)||'null'
    );
  }catch{}


  if(lastTransfer){
    if(Number.isFinite(lastTransfer.personalSavings)){
      personal.value=lastTransfer.personalSavings;
    }
    if(Number.isFinite(lastTransfer.personalPension)){
      personalPension.value=lastTransfer.personalPension;
    }
  }

  function fingerprint(){
    const p=sg
      ?globalThis.RetireSGProjection
      :globalThis.RetireIDProjection;

    return p?JSON.stringify(p):null;
  }

  const personalLabel=document.createElement('label');
  const personalText=document.createElement('span');
  personalLabel.append(personalText,personal);

  const jpConfirm=document.createElement('input');
  jpConfirm.id='v24-transfer-'+country+'-jp-confirm';
  jpConfirm.type='checkbox';

  const jpLabel=document.createElement('label');
  const jpText=document.createElement('span');
  jpLabel.append(jpConfirm,jpText);
  jpLabel.hidden=sg;

  const heading=document.createElement('h3');
  const summary=document.createElement('p');
  const notice=document.createElement('p');
  const status=document.createElement('p');
  status.id='v24-transfer-'+country+'-status';

  const confirm=document.createElement('input');
  confirm.id='v24-transfer-'+country+'-confirm';
  confirm.type='checkbox';

  const label=document.createElement('label');
  const labelText=document.createElement('span');
  label.append(confirm,labelText);

  const amount=document.createElement('input');
  amount.id='v24-transfer-'+country+'-amount';
  amount.type='number';
  amount.min='0';
  amount.step='any';
  amount.placeholder='0';

  const amountLabel=document.createElement('label');
  const amountText=document.createElement('span');
  amountLabel.append(amountText,amount);
  amountLabel.hidden=!sg;

  const apply=document.createElement('button');
  apply.id='v24-transfer-'+country+'-apply';
  apply.type='button';

  panel.append(
    heading,summary,notice,label,
    amountLabel,jpLabel,personalLabel,
    personalPensionLabel,apply,status
  );

  const anchor=sg
    ?$('sgRetForm')
    :$('idSustainCalculate');

  anchor.before(panel);

  /* V2.4 Statutory Transfer Guard */
  const personalOnly=document.createElement('button');
  personalOnly.id='v24-transfer-'+country+'-personal-only';
  personalOnly.type='button';
  personalOnly.textContent='Use personal savings only';
  personalOnly.style.cssText=
    'min-height:48px;margin:8px 0;background:#E8F1EF;'+
    'color:#285E61;border:1px solid #D4E2DF';
  panel.append(personalOnly);

  function recalculate(){
    if(sg){
      $('sgRetForm').requestSubmit();
    }else{
      $('idSustainCalculate').click();
    }
  }

  function clearTransfer(){
    localStorage.removeItem(transferKey);
    lastTransfer=null;
  }

  personalOnly.addEventListener('click',()=>{
    if(personal.value===''||!personal.checkValidity()){
      personal.reportValidity();
      return;
    }

    if(!sg&&(personalPension.value===''||
       !personalPension.checkValidity())){
      personalPension.reportValidity();
      return;
    }

    try{
      clearTransfer();
      RetireNumbers.write(savings,personal.valueAsNumber);

      if(!sg){
        RetireNumbers.write(
          pension,personalPension.valueAsNumber
        );
      }

      refresh();
      recalculate();
    }catch(e){
      status.textContent=e.message;
    }
  });



  function refresh(){
    const p=readStatutoryProjection(country);
    projectionAvailable=Boolean(p);

    confirm.checked=false;
    jpConfirm.checked=false;
    amount.value='';
    apply.disabled=true;
    const stale=lastTransfer&&
      lastTransfer.projection!==fingerprint();

    status.style.color=stale?'#92400e':'#285E61';
    status.textContent=stale
      ?'Previous statutory transfer requires reconfirmation. The projection has changed.'
      :lastTransfer
        ?'Previously confirmed benefits transferred.'
        :'';

    const bm=!sg&&$('idLanguageToggle')?.getAttribute('aria-pressed')==='true';


    personalOnly.textContent=bm
      ?'Gunakan tabungan pribadi saja'
      :'Use personal savings only';

    heading.textContent=bm
      ?'Manfaat pensiun yang diproyeksikan'
      :'Projected statutory retirement benefits';

    labelText.textContent=bm
      ?'Saya telah memeriksa kelayakan pencairan manfaat.'
      :'I have checked my benefit withdrawal eligibility.';

    amountText.textContent='Confirmed withdrawable CPF amount';

    personalPensionText.textContent=bm
      ?'Pendapatan pensiun bulanan selain JP'
      :'Monthly pension income excluding JP';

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
    const selected=confirm.checked||
      (!sg&&jpConfirm.checked);

    const validPersonal=personal.value!==''&&
      personal.checkValidity();

    const validPension=sg||
      (personalPension.value!==''&&
       personalPension.checkValidity());

    const validAmount=!sg||
      (amount.value!==''&&amount.checkValidity());

    apply.disabled=!(
      projectionAvailable&&selected&&
      validPersonal&&validPension&&validAmount
    );
  }

  confirm.addEventListener('change',updateButton);
  jpConfirm.addEventListener('change',updateButton);
  personal.addEventListener('input',updateButton);
  personalPension.addEventListener('input',updateButton);
  amount.addEventListener('input',updateButton);


  apply.addEventListener('click',()=>{
    updateButton();
    if(apply.disabled)return;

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

      if(sg&&RetireNumbers.read($('sgRet_age'))!==p.retirementAge){
        throw Error(
          'Use the projected retirement age before transferring CPF benefits.'
        );
      }



      const combined=combineRetirementCapital({
        personalSavings:personal.valueAsNumber,
        personalPension:sg?0:personalPension.valueAsNumber,
        statutoryCapital:p.accessible,
        statutoryPension:sg?0:p.monthlyPension
      });

      if(!window.confirm(
        'Replace the retirement savings'+
        (sg?'':' and monthly pension')+
        ' with the explicitly entered personal amounts '+
        'plus the selected statutory benefits? '+
        'Previously transferred benefits are not added again. '+
        'Unselected statutory benefits will be excluded.'
      ))return;

      const nextTransfer={
        projection:fingerprint(),
        savings:combined.savings,
        personalSavings:personal.valueAsNumber,
        personalPension:sg?null:personalPension.valueAsNumber,
        pension:sg?null:combined.pension
      };

      try{
        localStorage.setItem(
          transferKey,JSON.stringify(nextTransfer)
        );
      }catch{
        throw Error(
          'Unable to save benefit confirmation. '+
          'No statutory benefits have been transferred.'
        );
      }

      lastTransfer=nextTransfer;

      RetireNumbers.write(savings,combined.savings);

      if(!sg){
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

      recalculate();
      status.style.color='#285E61';
      status.textContent=
        'Confirmed benefits transferred. Reconfirm after changing the statutory projection.';

      confirm.checked=false;
      jpConfirm.checked=false;
      amount.value='';
      updateButton();

    }catch(e){
      status.textContent=e.message;
    }
  });



  document.addEventListener('retireasia:id-transfer-reset',()=>{
    if(sg)return;
    lastTransfer=null;
    personal.value='';
    personalPension.value='';
    refresh();
  });

  let refreshTimer;

  document.addEventListener(
    'retireasia:'+country+'-projection',
    ()=>{
      clearTimeout(refreshTimer);
      refreshTimer=setTimeout(()=>{
        refresh();
        if(lastTransfer&&
           lastTransfer.projection!==fingerprint()){
          recalculate();
        }
      },0);
    }
  );

  $('sgRetReset')?.addEventListener('click',()=>{
    if(!sg)return;
    try{
      clearTransfer();
      personal.value='';
      refresh();
    }catch(e){
      status.textContent=e.message;
    }
  },true);

  if(lastTransfer&&
     lastTransfer.projection!==fingerprint()){
    setTimeout(recalculate,0);
  }


  refresh();
}

mount('sg');
mount('id');
