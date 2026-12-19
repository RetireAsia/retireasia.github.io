'use strict';
const byId=id=>document.getElementById(id);

const thStatutoryStorage='retireasia-th-statutory-v24';

function thStatutoryFields(){
  return [...document.querySelectorAll(
    'input[id],select[id]'
  )].filter(el=>
    /^(s33|s39|s40|nsf|pvd|draw)/.test(el.id)
  );
}

try{
  const saved=JSON.parse(
    localStorage.getItem(thStatutoryStorage)||'{}'
  );

  for(const el of thStatutoryFields()){
    if(!Object.hasOwn(saved,el.id))continue;

    if(el.type==='checkbox'){
      el.checked=saved[el.id]===true;
    }else if(typeof saved[el.id]==='string'){
      el.value=el.type==='number'
        ?saved[el.id].replaceAll(',','')
        :saved[el.id];
    }
  }
}catch{}

function thSaveStatutory(){
  try{
    localStorage.setItem(
      thStatutoryStorage,
      JSON.stringify(Object.fromEntries(
        thStatutoryFields().map(el=>[
          el.id,
          el.type==='checkbox'?el.checked:el.value
        ])
      ))
    );
  }catch{}
}

document.addEventListener('change',e=>{
  if(thStatutoryFields().includes(e.target)){
    thSaveStatutory();
  }
});

document.addEventListener('input',e=>{
  if(thStatutoryFields().includes(e.target)){
    thSaveStatutory();
  }
});

for(const id of ["s33wage","s40extra","nsfdeposit","pvdbalance","pvdsalary","drawbalance","drawexpense","drawpension"])RetireNumbers.attach(byId(id));
const baht=n=>'฿'+Math.round(n).toLocaleString('en-US');
const isThai=()=>document.documentElement.lang==='th';
const msg=(en,th)=>isThai()?th:en;
const translations={
 'Age 55 has not been reached.':'ยังมีอายุไม่ถึง 55 ปี',
 'Insured status must end before pension commencement under the current-rule model.':'ตามแบบจำลองหลักเกณฑ์ปัจจุบัน ต้องสิ้นสุดสถานะผู้ประกันตนก่อนเริ่มรับบำนาญ',
 'Fewer than 180 contribution months: monthly pension eligibility is not met. A separate old-age gratuity may apply; this engine does not calculate it.':'ส่งเงินสมทบน้อยกว่า 180 เดือน จึงไม่เข้าเงื่อนไขบำนาญรายเดือน อาจมีสิทธิได้รับบำเหน็จชราภาพแยกต่างหาก ซึ่งเครื่องมือนี้ยังไม่คำนวณ',
 'Meets the modeled age, contribution-month and ceased-insured-status conditions.':'ผ่านเงื่อนไขอายุ จำนวนเดือนส่งเงินสมทบ และการสิ้นสุดสถานะผู้ประกันตนตามแบบจำลองนี้',
 'Section 39 requires at least 12 months previously insured under Section 33.':'มาตรา 39 กำหนดให้เคยเป็นผู้ประกันตนมาตรา 33 และส่งเงินสมทบไม่น้อยกว่า 12 เดือน',
 'Section 39 application must be made within six months after leaving employment.':'ต้องยื่นสมัครมาตรา 39 ภายใน 6 เดือนหลังออกจากงาน',
 'Confirm that the applicant is not receiving Social Security disability benefit.':'โปรดยืนยันว่าผู้สมัครไม่ได้รับประโยชน์ทดแทนกรณีทุพพลภาพจากประกันสังคม',
 'Applicant must be Thai or meet one of the SSO qualifying non-Thai identity categories.':'ผู้สมัครต้องมีสัญชาติไทยหรือมีเอกสารประจำตัวคนต่างด้าวตามประเภทที่สำนักงานประกันสังคมกำหนด',
 'Published SSO material gives an age range of 15–65; confirm current enrolment conditions.':'ข้อมูลสำนักงานประกันสังคมระบุอายุ 15–65 ปี โปรดยืนยันเงื่อนไขการสมัครล่าสุด',
 'Cannot simultaneously be insured under Section 33 or 39.':'ไม่สามารถเป็นผู้ประกันตนมาตรา 33 หรือมาตรา 39 พร้อมกันได้',
 'Membership in specified government or state-enterprise pension schemes is an exclusion in published SSO eligibility guidance.':'การเป็นสมาชิกระบบบำนาญภาครัฐหรือรัฐวิสาหกิจบางประเภทเป็นข้อยกเว้นตามแนวทางคุณสมบัติของสำนักงานประกันสังคม',
 'NSF membership requires Thai nationality.':'การเป็นสมาชิก กอช. ต้องมีสัญชาติไทย',
 'NSF membership age range is 15–60.':'อายุผู้สมัครสมาชิก กอช. ต้องอยู่ระหว่าง 15–60 ปี',
 'NSF eligibility excludes a person insured under Social Security who contributes for old-age benefits.':'ผู้ที่เป็นผู้ประกันตนประกันสังคมและส่งเงินสมทบกรณีชราภาพไม่มีสิทธิสมัคร กอช.',
 'NSF FAQ states Section 40 Options 2 and 3 are excluded because they include old-age benefits; Option 1 may remain eligible.':'ข้อมูล กอช. ระบุว่าผู้ประกันตนมาตรา 40 ทางเลือก 2 และ 3 ซึ่งมีสิทธิชราภาพไม่เข้าเกณฑ์ ส่วนทางเลือก 1 อาจยังสมัครได้',
 'NSF eligibility excludes a provident-fund member.':'สมาชิกกองทุนสำรองเลี้ยงชีพไม่มีสิทธิสมัคร กอช.',
 'NSF eligibility excludes a Government Pension Fund member.':'สมาชิกกองทุนบำเหน็จบำนาญข้าราชการไม่มีสิทธิสมัคร กอช.',
 'Other specified public-sector pension membership may exclude NSF eligibility.':'การเป็นสมาชิกระบบบำนาญภาครัฐประเภทอื่นอาจเป็นข้อยกเว้นของ กอช.',
 'NSF eligibility excludes a person currently serving in a government position covered by a public pension law.':'ผู้ที่ปฏิบัติงานในตำแหน่งราชการซึ่งอยู่ภายใต้กฎหมายบำนาญภาครัฐไม่มีสิทธิสมัคร กอช.',
 'NSF membership is intended for eligible informal or self-employed people without a regular employer; formal employment requires confirmation with NSF.':'กอช. มุ่งให้สิทธิแก่ผู้ประกอบอาชีพอิสระหรือแรงงานนอกระบบที่ไม่มีนายจ้างประจำ ผู้ที่ทำงานในระบบควรยืนยันสิทธิกับ กอช.',
 'NSF eligibility excludes a member of the private-school welfare fund.':'สมาชิกกองทุนสงเคราะห์ตามกฎหมายโรงเรียนเอกชนไม่มีสิทธิสมัคร กอช.',
 'A serving public officer covered by the specified government pension laws is excluded from Section 40 enrolment.':'เจ้าหน้าที่รัฐที่ยังปฏิบัติงานและอยู่ภายใต้กฎหมายบำเหน็จบำนาญที่กำหนดไม่มีสิทธิสมัครมาตรา 40.',
 'Contribution months must be a whole number':'จำนวนเดือนที่ส่งเงินสมทบต้องเป็นจำนวนเต็ม',
 'Section 40 option must be 1, 2 or 3':'ทางเลือกมาตรา 40 ต้องเป็น 1, 2 หรือ 3',
 'Additional old-age savings are available only under Section 40 Options 2 and 3':'เงินออมชราภาพเพิ่มเติมใช้ได้เฉพาะมาตรา 40 ทางเลือก 2 และ 3'
};
const localize=x=>isThai()?(translations[x]||x):x;
const localizeList=xs=>xs.map(localize).join(' ');
function run(id,fn){byId(id).addEventListener('click',()=>{try{fn()}catch(error){byId(id.replace('calc','out')).textContent=localize(error.message)}});}
run('s33calc',()=>{
 const r=RetireAsiaThailandStatutory.section33Pension({contributionMonths:byId('s33months').value,averageLast60MonthWage:RetireNumbers.read(byId('s33wage')),age:byId('s33age').value,insuredStatusEnded:byId('s33ended').checked});
 byId('s33out').textContent=r.eligible?msg('Estimated legacy-rule pension: ','ประมาณการบำนาญตามหลักเกณฑ์เดิม: ')+baht(r.monthlyPensionTHB)+msg(' / month ('+r.ratePercent+'% of average insured wage). ',' ต่อเดือน ('+r.ratePercent+'% ของค่าจ้างผู้ประกันตนเฉลี่ย) ')+localize(r.reason):localize(r.reason);
});
run('s39calc',()=>{
 const r=RetireAsiaThailandStatutory.section39ContributionRecord({months:byId('s39months').value});
 const e=RetireAsiaThailandEligibility.section39Screen({previousSection33Months:Number(byId('s39prior').value),monthsSinceLeavingSection33:Number(byId('s39since').value),receivingSSODisabilityBenefit:byId('s39disability').checked});
 byId('s39out').textContent=msg('Illustrative contributions: ','เงินสมทบโดยประมาณ: ')+baht(r.totalContributionsTHB)+msg(' ('+baht(r.monthlyContributionTHB)+' per month). Preliminary eligibility: ',' ('+baht(r.monthlyContributionTHB)+' ต่อเดือน) การคัดกรองสิทธิเบื้องต้น: ')+(e.eligibleForFurtherReview?msg('no screening exclusion entered','ไม่พบข้อยกเว้นจากข้อมูลที่กรอก'):localizeList(e.reasons))+msg('. Confirm directly with SSO.',' โปรดยืนยันกับสำนักงานประกันสังคมโดยตรง');
});
run('s40calc',()=>{
 const option=Number(byId('s40option').value);
 const r=RetireAsiaThailandStatutory.section40ContributionRecord({option,months:byId('s40months').value,monthlyAdditionalSavingsTHB:RetireNumbers.read(byId('s40extra'))});
 const e=RetireAsiaThailandStatutory.section40Eligibility({thaiCitizen:byId('s40thai').checked,eligibleNonThaiIdentity:byId('s40nonthai').checked,age:Number(byId('s40age').value),section33Or39Insured:byId('s40other').checked,gpfMember:byId('s40gpf').checked,otherPublicPensionMember:byId('s40otherpublic').checked,publicOfficer:byId('s40government').checked});
 const oldAgeText=option===1?msg('Option 1 has no old-age benefit.','ทางเลือก 1 ไม่มีสิทธิประโยชน์ชราภาพ'):option===2?msg('Illustrative Option 2 old-age gratuity principal before SSO-declared annual returns: ','เงินบำเหน็จชราภาพทางเลือก 2 โดยประมาณก่อนรวมผลตอบแทนรายปีที่สำนักงานประกันสังคมประกาศ: ')+baht(r.illustrativeOldAgePrincipalBeforeAnnualReturnsTHB)+'.':msg('Official descriptions remain inconsistent. The Ministry of Labour update dated 18 January 2026 calls Option 3 an old-age pension. An SSO announcement reported 28 June 2026 says insured persons under Options 2 and 3 who reach age 60 and end insured status receive their savings plus returns. The exact post-amendment Option 3 legal formula and eligibility are not reconciled in the public summaries reviewed. No Option 3 amount is calculated pending written SSO clarification.','คำอธิบายจากหน่วยงานทางการยังไม่ตรงกัน ข่าวกระทรวงแรงงานวันที่ 18 มกราคม 2569 ระบุว่าทางเลือก 3 มีบำนาญชราภาพ ขณะที่ข่าวสำนักงานประกันสังคมที่รายงานเมื่อวันที่ 28 มิถุนายน 2569 ระบุว่าผู้ประกันตนทางเลือก 2 และ 3 ที่มีอายุครบ 60 ปีและสิ้นสุดสถานะผู้ประกันตนจะได้รับเงินออมพร้อมผลตอบแทน แต่ข้อมูลสาธารณะที่ตรวจสอบยังไม่สามารถยืนยันสูตรตามกฎหมายหลังการแก้ไขและคุณสมบัติของทางเลือก 3 ได้อย่างชัดเจน จึงยังไม่คำนวณจำนวนเงินทางเลือก 3 จนกว่าจะได้รับคำชี้แจงเป็นลายลักษณ์อักษรจากสำนักงานประกันสังคม');
 byId('s40out').textContent=msg('Preliminary eligibility: ','การคัดกรองสิทธิเบื้องต้น: ')+(e.eligibleForFurtherReview?msg('no screening exclusion entered','ไม่พบข้อยกเว้นจากข้อมูลที่กรอก'):localizeList(e.reasons))+msg('. Member contributions entered: ',' เงินสมทบสมาชิกที่กรอก: ')+baht(r.totalMemberContributionsTHB)+'. '+oldAgeText+msg(' Additional savings entered: ',' เงินออมเพิ่มเติมที่กรอก: ')+baht(r.monthlyAdditionalSavingsTHB)+msg(' per month. Confirm current entitlement and returns with SSO.',' ต่อเดือน โปรดยืนยันสิทธิและผลตอบแทนปัจจุบันกับสำนักงานประกันสังคม');
});
run('nsfcalc',()=>{
 const r=RetireAsiaThailandStatutory.nsfProjection({currentAge:byId('nsfage').value,annualMemberDeposit:RetireNumbers.read(byId('nsfdeposit')),years:byId('nsfyears').value,annualReturn:byId('nsfreturn').value});
 const e=RetireAsiaThailandEligibility.screenNSF({thaiCitizen:byId('nsfthai').checked,age:Number(byId('nsfage').value),ssoOldAgeInsured:byId('nsfsso').checked,section40Option:Number(byId('nsfs40').value),providentFundMember:byId('nsfpvd').checked,gpfMember:byId('nsfgpf').checked,otherSpecifiedPublicPension:byId('nsfother').checked,governmentEmployee:byId('nsfgov').checked,privateSchoolWelfareFundMember:byId('nsfprivate').checked,formalEmployment:byId('nsfemployed').checked});
 byId('nsfout').textContent=msg('Preliminary eligibility: ','การคัดกรองสิทธิเบื้องต้น: ')+(e.eligibleForFurtherReview?msg('no screening exclusion entered','ไม่พบข้อยกเว้นจากข้อมูลที่กรอก'):localizeList(e.reasons))+msg('. Member deposits: ',' เงินฝากสมาชิก: ')+baht(r.totalMemberDepositsTHB)+msg('; government match scenario: ','; เงินสมทบจากรัฐตามสถานการณ์: ')+baht(r.totalGovernmentMatchingTHB)+msg('; projected account value: ','; มูลค่าบัญชีที่คาดการณ์: ')+baht(r.finalBalanceTHB)+msg('. This projection is informational and must not be added if the same NSF account is already included in another balance.',' เป็นการประมาณการเพื่อข้อมูล และห้ามนำไปรวมซ้ำหากยอด กอช. นี้รวมอยู่ในสินทรัพย์อื่นแล้ว');
});
run('pvdcalc',()=>{
 const r=RetireAsiaThailandStatutory.providentFundProjection({openingBalance:RetireNumbers.read(byId('pvdbalance')),monthlySalary:RetireNumbers.read(byId('pvdsalary')),employeeRatePercent:byId('pvdemployee').value,employerRatePercent:byId('pvdemployer').value,years:byId('pvdyears').value,annualReturn:byId('pvdreturn').value,contributionGrowth:byId('pvdgrowth').value});
 byId('pvdout').textContent=msg('Illustrative gross fund accumulation: ','ยอดสะสมกองทุนรวมโดยประมาณ: ')+baht(r.finalGrossAccumulationTHB)+msg('. Employee contributions: ',' เงินสมทบลูกจ้าง: ')+baht(r.totalEmployeeContributionsTHB)+msg('; employer contributions: ','; เงินสมทบนายจ้าง: ')+baht(r.totalEmployerContributionsTHB)+msg('. Actual employer vesting depends on fund rules. Enter this fund only once in Pillar 1.',' การได้รับสิทธิในเงินสมทบนายจ้างจริงขึ้นอยู่กับข้อบังคับกองทุน โปรดบันทึกยอดกองทุนนี้เพียงครั้งเดียวในเสาหลักที่ 1');
});
const thCarePrefix='th_main_',thCareHost=byId('drawcalc').parentNode,thCareMount=state=>{byId(thCarePrefix+'healthcare')?.remove();RetireHealthcare.renderCare(thCareHost,state,'th',isThai()?'th':'en','THB',thCarePrefix);};thCareMount({});const thCarePanel=document.createElement('div'),thCareAnchor=document.createElement('div');thCarePanel.id='thCareComparison';thCarePanel.append(thCareAnchor);thCareHost.append(thCarePanel);thCarePanel.hidden=true;
run('drawcalc',()=>{
 const inputs={openingBalance:RetireNumbers.read(byId('drawbalance')),monthlyExpense:RetireNumbers.read(byId('drawexpense')),monthlyPension:RetireNumbers.read(byId('drawpension')),annualReturn:byId('drawreturn').value,annualInflation:byId('drawinflation').value,annualPensionGrowth:byId('drawpensiongrowth').value,maxYears:byId('drawyears').value};const care=RetireHealthcare.readCare(thCarePrefix);inputs.healthcare=care.healthcareEnabled?care.healthcare:null;inputs.retirementAge=Number(byId('retire').value);const r=RetireAsiaThailandStatutory.retirementDrawdown(inputs),z=RetireAsiaThailandStatutory.retirementDrawdown({...inputs,annualReturn:0});const points=q=>[[0,q.openingBalanceTHB],...q.rows.filter((a,i)=>a.month%12===0||i===q.rows.length-1).map(a=>[a.month/12,a.closingBalanceTHB])];globalThis.RetireReturnGraph?.(byId('drawout'),[{label:inputs.annualReturn+'%',points:points(r),shortfall:r.depletedAtMonth===null?null:r.depletedAtMonth/12},{label:'0%',points:points(z),shortfall:z.depletedAtMonth===null?null:z.depletedAtMonth/12}],{end:Number(inputs.maxYears),title:msg('Retirement savings (THB) by year','เงินออมหลังเกษียณ (บาท) ตามปี'),calendar:{currency:'THB',origin:0,baseYear:new Date().getFullYear()
  +Number(byId('retire').value)
  -Number(byId('age').value)},shortfall:msg('Depletion (years)','เงินหมด (ปี)'),none:msg('Not reached','ไม่ถึง')});
 thCarePanel.hidden=!care.healthcareEnabled;if(care.healthcareEnabled){const c=RetireHealthcare.careLabels('th',isThai()?'th':'en'),base=RetireAsiaThailandStatutory.retirementDrawdown({...inputs,healthcare:{...care.healthcare,careCost:0,careBenefit:0}});globalThis.RetireReturnGraph(thCareAnchor,[{label:c[14],points:points(r),shortfall:r.depletedAtMonth===null?null:r.depletedAtMonth/12},{label:c[15],points:points(base),shortfall:base.depletedAtMonth===null?null:base.depletedAtMonth/12}],{title:c[16]+' (THB)',calendar:{currency:'THB',origin:0,baseYear:new Date().getFullYear()
  +Number(byId('retire').value)
  -Number(byId('age').value)},none:msg('Not reached','ไม่ถึง'),shortfall:msg('Depletion (years)','เงินหมด (ปี)'),end:Number(inputs.maxYears)});}
 byId('drawout').textContent=r.depletedAtMonth?msg('Funds are projected to deplete after ','คาดว่าเงินจะหมดภายใน ')+r.depletedAtMonth+msg(' months (',' เดือน (')+(r.depletedAtMonth/12).toFixed(1)+msg(' years) under these assumptions.',' ปี) ภายใต้สมมติฐานนี้'):msg('Funds remain after ','หลังจาก ')+r.yearsSimulated.toFixed(1)+msg(' years: ',' ปี คาดว่าจะยังมีเงินเหลือ ')+baht(r.finalBalanceTHB)+'.';
});
window.RetireAsiaThailandRefreshStatutoryOutputs=()=>{const care=RetireHealthcare.readCare(thCarePrefix);thCareMount(care);
 const pairs=[['s33out','s33calc'],['s39out','s39calc'],['s40out','s40calc'],['nsfout','nsfcalc'],['pvdout','pvdcalc'],['drawout','drawcalc']];
 for(const [out,button] of pairs)if(byId(out).textContent.trim())byId(button).click();
};


/* V2.4 Statutory Automatic Calculation */
{
  const groups=['s33','s39','s40','nsf','pvd','draw'];
  const timers=new Map();

  function fields(group){
    return [...document.querySelectorAll(
      'input[id],select[id],textarea[id]'
    )].filter(el=>
      el.id.startsWith(group)||
      (group==='draw'&&el.id.startsWith(thCarePrefix))
    );
  }

  function clearResult(group){
    const out=byId(group+'out');
    out.textContent='';

    if(group==='draw'){
      const graph=out.nextElementSibling;
      if(graph?.matches('[data-return-graph]')){
        graph.remove();
      }
      thCarePanel.hidden=true;
    }
  }

  function schedule(group){
    clearTimeout(timers.get(group));
    clearResult(group);

    timers.set(group,setTimeout(()=>{
      const invalid=fields(group).some(el=>
        !el.disabled&&el.willValidate&&!el.validity.valid
      );

      if(invalid)return;
      byId(group+'calc').click();
    },300));
  }

  function onChange(e){
    const el=e.target;

    if(!el.matches('input[id],select[id],textarea[id]')){
      return;
    }

    if(el.id.startsWith(thCarePrefix)||el.id==='retire'){
      schedule('draw');
      return;
    }

    const group=groups.find(g=>el.id.startsWith(g));

    if(group)schedule(group);
  }

  document.addEventListener('input',onChange);
  document.addEventListener('change',onChange);

  for(const group of groups){
    byId(group+'calc').addEventListener('click',()=>{
      clearTimeout(timers.get(group));
    },true);
  }
}


/* V2.4 Thailand Inflation Linkage */
{
  const source=byId('infl');
  const target=byId('drawinflation');
  const storageKey='retireasia-th-inflation-override-v24';

  let manual=false;
  const valueKey=storageKey+'-value';

  try{
    manual=localStorage.getItem(storageKey)==='true';
    const saved=localStorage.getItem(valueKey);
    if(manual&&saved!==null)target.value=saved;
  }catch{}

  const status=document.createElement('small');
  status.style.cssText=
    'display:block;margin:6px 0;color:#285E61';

  const restore=document.createElement('button');
  restore.type='button';
  restore.style.cssText=
    'background:#E8F1EF;color:#285E61;min-height:48px';

  target.after(status,restore);

  function setManual(value){
    manual=value;
    try{
      localStorage.setItem(storageKey,String(value));
      if(value)localStorage.setItem(valueKey,target.value);
      else localStorage.removeItem(valueKey);
    }catch{}
  }

  function apply(){
    const value=Number(source.value);

    restore.textContent=msg(
      'Use projected inflation',
      'ใช้อัตราเงินเฟ้อจากแผนหลัก'
    );

    const valid=source.value.trim()!==''&&
      Number.isFinite(value)&&
      value>=0&&value<=30;

    restore.disabled=!valid;

    if(!valid){
      status.textContent=msg(
        'Enter a valid inflation assumption.',
        'กรุณาระบุอัตราเงินเฟ้อที่ถูกต้อง'
      );
      return;
    }

    if(manual){
      status.textContent=msg(
        'Manual inflation override',
        'กำหนดอัตราเงินเฟ้อเอง'
      );
      return;
    }

    if(Number(target.value)!==value){
      RetireNumbers.write(target,value);
      target.dispatchEvent(
        new Event('change',{bubbles:true})
      );
    }

    status.textContent=msg(
      'Linked to the main retirement projection',
      'เชื่อมโยงกับแผนเกษียณหลัก'
    );
  }

  target.addEventListener('input',()=>{
    setManual(true);
    apply();
  });

  source.addEventListener('input',apply);
  source.addEventListener('change',apply);

  restore.addEventListener('click',()=>{
    setManual(false);
    apply();
  });

  new MutationObserver(apply).observe(
    document.documentElement,{
      attributes:true,
      attributeFilter:['lang']
    }
  );

  apply();
}


/* V2.4 Thailand Capital Linkage */
{
  const field=byId('drawbalance');
  const key='retireasia-th-capital-link-v24';

  let state={manual:false,includeEmployment:false};

  try{
    state={
      ...state,
      ...JSON.parse(localStorage.getItem(key)||'{}')
    };
  }catch{}

  if(state.manual&&typeof state.manualValue==='string'){
    field.value=state.manualValue;
  }

  const panel=document.createElement('div');
  panel.style.cssText=
    'padding:12px;background:#E8F1EF;'+
    'border:1px solid #D4E2DF;border-radius:10px';

  const status=document.createElement('p');
  status.id='v24-th-capital-status';
  const confirm=document.createElement('input');
  confirm.id='v24-th-employment-confirm';
  confirm.type='checkbox';
  confirm.checked=state.includeEmployment;

  const label=document.createElement('label');
  const caption=document.createElement('span');
  label.append(confirm,caption);

  const restore=document.createElement('button');
  restore.id='v24-th-capital-restore';
  restore.type='button';

  panel.append(status,label,restore);
  (field.closest('label')||field).after(panel);

  function save(){
    try{
      localStorage.setItem(key,JSON.stringify(state));
    }catch{}
  }

  function apply(){
    const p=globalThis.RetireTHProjection;

    caption.textContent=msg(
      'Include employment savings confirmed available at retirement',
      'รวมเงินออมจากการจ้างงานที่ยืนยันว่าถอนได้เมื่อเกษียณ'
    );

    restore.textContent=msg(
      'Use projected retirement savings',
      'ใช้เงินออมเกษียณจากแผนหลัก'
    );

    const valid=p&&[
      p.cash,p.investments,p.employment
    ].every(v=>Number.isFinite(v)&&v>=0);

    restore.disabled=!valid;
    const fingerprint=valid?JSON.stringify(p):null;

    if(state.includeEmployment&&
       state.confirmedProjection!==fingerprint){
      state.includeEmployment=false;
      confirm.checked=false;
      delete state.confirmedProjection;
      save();
    }

    confirm.disabled=!valid;


    if(!valid){
      if(!state.manual&&field.value!==''){
        field.value='';
        field.dispatchEvent(
          new Event('change',{bubbles:true})
        );
      }
      status.textContent=msg(
        'Valid retirement projection required.',
        'กรุณาตรวจสอบแผนเกษียณ'
      );
      return;
    }

    const projected=p.cash+p.investments+
      (state.includeEmployment?p.employment:0);

    if(state.manual){
      status.textContent=msg(
        'Manual savings override',
        'กำหนดเงินออมเอง'
      );
      return;
    }

    if(RetireNumbers.read(field)!==projected){
      RetireNumbers.write(field,projected);
      field.dispatchEvent(
        new Event('change',{bubbles:true})
      );
    }

    status.textContent=msg(
      'Linked projected retirement savings: ',
      'เงินออมเกษียณจากแผนหลัก: '
    )+baht(projected);
  }

  field.addEventListener('input',()=>{
    state.manual=true;
    state.manualValue=field.value;
    save();
    apply();
  });

  confirm.addEventListener('change',()=>{
    state.includeEmployment=confirm.checked;
    state.confirmedProjection=confirm.checked
      ?JSON.stringify(globalThis.RetireTHProjection)
      :null;
    save();
    apply();
  });

  restore.addEventListener('click',()=>{
    state.manual=false;
    delete state.manualValue;
    save();
    apply();
  });

  document.addEventListener(
    'retireasia:th-projection',apply
  );

  new MutationObserver(apply).observe(
    document.documentElement,{
      attributes:true,
      attributeFilter:['lang']
    }
  );

  apply();
}


/* V2.4 Thailand Pension Linkage */
{
  const field=byId('drawpension');

  const panel=document.createElement('div');
  panel.style.cssText=
    'padding:12px;background:#E8F1EF;'+
    'border:1px solid #D4E2DF;border-radius:10px';

  const status=document.createElement('p');
  const transfer=document.createElement('button');
  transfer.type='button';

  panel.append(status,transfer);
  (field.closest('label')||field).after(panel);

  const pensionKey='retireasia-th-pension-transfer-v24';
  let confirmed=null;

  try{
    confirmed=JSON.parse(
      localStorage.getItem(pensionKey)||'null'
    );
  }catch{}

  function fingerprint(){
    return JSON.stringify([
      byId('retire').value,
      byId('s33age').value,
      byId('s33months').value,
      RetireNumbers.read(byId('s33wage')),
      byId('s33ended').checked
    ]);
  }

  function projection(){
    try{
      const age=Number(byId('s33age').value);
      const retirementAge=Number(byId('retire').value);

      if(age!==retirementAge)return null;

      const result=
        RetireAsiaThailandStatutory.section33Pension({
          contributionMonths:byId('s33months').value,
          averageLast60MonthWage:
            RetireNumbers.read(byId('s33wage')),
          age,
          insuredStatusEnded:byId('s33ended').checked
        });

      if(!result.eligible||
         !Number.isFinite(result.monthlyPensionTHB)||
         result.monthlyPensionTHB<0)return null;

      return result.monthlyPensionTHB;

    }catch{
      return null;
    }
  }

  function refresh(){
    const amount=projection();

    if(confirmed&&(
       confirmed.fingerprint!==fingerprint()||
       amount===null)){
      confirmed=null;
      try{
        localStorage.removeItem(pensionKey);
      }catch{}
      RetireNumbers.write(field,0);
      field.dispatchEvent(
        new Event('change',{bubbles:true})
      );
    }


    transfer.textContent=msg(
      'Use estimated Section 33 pension',
      'ใช้ประมาณการบำนาญมาตรา 33'
    );


    if(confirmed&&amount!==null&&
       confirmed.fingerprint===fingerprint()&&
       RetireNumbers.read(field)!==amount){
      RetireNumbers.write(field,amount);
      field.dispatchEvent(
        new Event('change',{bubbles:true})
      );
    }

    transfer.disabled=amount===null;

    status.textContent=amount===null
      ?msg(
        'Eligible pension projection at retirement age required.',
        'ต้องมีประมาณการบำนาญที่เข้าเงื่อนไข ณ อายุเกษียณ'
      )
      :msg(
        'Estimated Section 33 monthly pension: ',
        'ประมาณการบำนาญรายเดือนมาตรา 33: '
      )+baht(amount);
  }

  transfer.addEventListener('click',()=>{
    const amount=projection();

    if(amount===null)return;

    if(!window.confirm(msg(
      'Replace monthly pension income with this estimate? Confirm entitlement with SSO and avoid double counting.',
      'แทนที่รายได้บำนาญรายเดือนด้วยประมาณการนี้หรือไม่ โปรดยืนยันสิทธิกับสำนักงานประกันสังคมและหลีกเลี่ยงการนับซ้ำ'
    )))return;

    const next={
      fingerprint:fingerprint(),
      amount
    };

    try{
      localStorage.setItem(
        pensionKey,JSON.stringify(next)
      );
    }catch{
      status.textContent=msg(
        'Unable to save pension confirmation.',
        'ไม่สามารถบันทึกการยืนยันบำนาญได้'
      );
      return;
    }

    confirmed=next;
    RetireNumbers.write(field,amount);

    field.dispatchEvent(
      new Event('change',{bubbles:true})
    );

    refresh();

    status.textContent+=msg(
      ' — transferred',
      ' — นำข้อมูลไปใช้แล้ว'
    );
  });

  function changed(e){
    if(e.target.id==='retire'||
       e.target.id?.startsWith('s33')){
      refresh();
    }
  }

  field.addEventListener('input',()=>{
    confirmed=null;
    try{
      localStorage.removeItem(pensionKey);
    }catch{}
  });

  document.addEventListener('input',changed);
  document.addEventListener('change',changed);

  byId('s33calc').addEventListener('click',refresh);

  new MutationObserver(refresh).observe(
    document.documentElement,{
      attributes:true,
      attributeFilter:['lang']
    }
  );

  refresh();
}


/* V2.4 Thailand Full Reset */
{
  const reset=document.createElement('button');
  reset.id='v24-th-reset';
  reset.type='button';

  function labelReset(){
    reset.textContent=msg(
      'Reset Thailand inputs',
      'รีเซ็ตข้อมูลประเทศไทย'
    );
  }

  labelReset();
  byId('calc').after(reset);

  new MutationObserver(labelReset).observe(
    document.documentElement,{
      attributes:true,
      attributeFilter:['lang']
    }
  );

  reset.addEventListener('click',()=>{
    if(!window.confirm(msg(
      'Reset Thailand main and statutory inputs?',
      'รีเซ็ตข้อมูลหลักและข้อมูลประกันสังคมประเทศไทยหรือไม่'
    )))return;

    for(const key of [
      'retireasia-th-main-v24',
      'retireasia-th-statutory-v24',
      'retireasia-th-capital-link-v24',
      'retireasia-th-pension-transfer-v24',
      'retireasia-th-inflation-override-v24',
      'retireasia-th-inflation-override-v24-value'
    ]){
      localStorage.removeItem(key);
    }

    location.reload();
  });
}
