/* RetireAsia V2.4 Projection Linkage */

export function createProjectionLink(initial={}){
  const projected=new Map();
  const overrides=new Map(Object.entries(initial));

  function update(values){
    for(const [key,value] of Object.entries(values)){
      if(value===null||value===undefined){
        projected.delete(key);
        continue;
      }

      if(typeof value!=='number'||
         !Number.isFinite(value)||value<0){
        throw new RangeError('Invalid projection: '+key);
      }

      projected.set(key,value);
    }

    return snapshot();
  }

  function override(key,value){
    if(typeof value!=='number'||
       !Number.isFinite(value)||value<0){
      throw new RangeError('Invalid override: '+key);
    }

    overrides.set(key,value);
    return snapshot();
  }

  function restore(key){
    if(key===undefined)overrides.clear();
    else overrides.delete(key);

    return snapshot();
  }

  function snapshot(){
    const keys=new Set([
      ...projected.keys(),
      ...overrides.keys()
    ]);

    return Object.fromEntries([...keys].map(key=>[
      key,{
        value:overrides.has(key)
          ?overrides.get(key)
          :projected.get(key),
        projected:projected.get(key)??null,
        source:overrides.has(key)
          ?'manual'
          :'projected'
      }
    ]));
  }

  return {update,override,restore,snapshot};
}

export function eligibleCapital(assets){
  const seen=new Set();
  let accessible=0;
  let restricted=0;

  for(const asset of assets){
    if(!asset.id||seen.has(asset.id)){
      throw new Error('Duplicate or missing asset ID');
    }

    seen.add(asset.id);

    for(const key of ['accessible','restricted']){
      if(!Number.isFinite(asset[key])||asset[key]<0){
        throw new RangeError('Invalid asset balance');
      }
    }

    accessible+=asset.accessible;
    restricted+=asset.restricted;
  }

  return {
    accessible,
    restricted,
    total:accessible+restricted
  };
}


export function retirementCalendar(
  currentAge,retirementAge,baseYear=new Date().getFullYear()
){
  if(!Number.isInteger(currentAge)||
     !Number.isInteger(retirementAge)||
     currentAge<0||
     retirementAge<currentAge||
     retirementAge>110||
     !Number.isInteger(baseYear)){
    throw new RangeError('Invalid retirement calendar');
  }

  return baseYear+retirementAge-currentAge;
}


export function singaporeBenefits(row,{
  withdrawalConfirmed=false,
  confirmedWithdrawable=0,
  confirmedMonthlyPension=null
}={}){
  const balances=['oa','sa','ma','ra'];

  for(const key of balances){
    if(!Number.isFinite(row[key])||row[key]<0){
      throw new RangeError('Invalid CPF balance');
    }
  }

  if(!Number.isFinite(confirmedWithdrawable)||
     confirmedWithdrawable<0||
     confirmedWithdrawable>row.oa+row.sa+row.ra){
    throw new RangeError('Invalid confirmed withdrawal');
  }

  if(confirmedMonthlyPension!==null&&
     (!Number.isFinite(confirmedMonthlyPension)||
      confirmedMonthlyPension<0)){
    throw new RangeError('Invalid CPF pension');
  }

  const total=balances.reduce((sum,k)=>sum+row[k],0);

  const accessible=withdrawalConfirmed
    ?confirmedWithdrawable:0;

  return {
    total,
    accessible,
    restricted:total-accessible,
    medicalBalance:row.ma,
    monthlyPension:confirmedMonthlyPension,
    withdrawalConfirmed
  };
}

export function indonesiaBenefits(row,{
  jhtWithdrawalConfirmed=false,
  jpPaymentConfirmed=false
}={}){
  for(const key of ['jht','jp','pension','lump','months']){
    if(!Number.isFinite(row[key])||row[key]<0){
      throw new RangeError('Invalid BPJS benefit');
    }
  }

  const pensionEligible=row.eligible&&row.months>=180;
  const lumpEligible=row.eligible&&row.months<180;

  const jht=jhtWithdrawalConfirmed?row.jht:0;

  const jpLump=jpPaymentConfirmed&&lumpEligible
    ?row.lump:0;

  const monthlyPension=jpPaymentConfirmed&&pensionEligible
    ?row.pension:0;

  return {
    accessible:jht+jpLump,
    jht,
    jpLump,
    monthlyPension,
    pensionEligible,
    lumpEligible,
    unconfirmedJht:jhtWithdrawalConfirmed?0:row.jht
  };
}


export function readStatutoryProjection(
  country,confirmation={},source=globalThis
){
  if(country==='sg'){
    const p=source.RetireSGProjection;

    if(!p?.balances)return null;

    return {
      retirementAge:p.retirementAge,
      ...singaporeBenefits(p.balances,confirmation)
    };
  }

  if(country==='id'){
    const p=source.RetireIDProjection;

    if(!p?.benefits)return null;

    return {
      retirementAge:p.retirementAge,
      ...indonesiaBenefits(p.benefits,confirmation)
    };
  }

  throw new RangeError('Unsupported country');
}


export function combineRetirementCapital({
  personalSavings,
  statutoryCapital,
  personalPension=0,
  statutoryPension=0
}){
  const values=[
    personalSavings,
    statutoryCapital,
    personalPension,
    statutoryPension
  ];

  if(values.some(v=>
    !Number.isFinite(v)||v<0
  )){
    throw new RangeError('Invalid retirement capital');
  }

  return {
    savings:personalSavings+statutoryCapital,
    pension:personalPension+statutoryPension
  };
}
