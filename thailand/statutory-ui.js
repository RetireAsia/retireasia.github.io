'use strict';
const byId=id=>document.getElementById(id);
byId('s40extra').dataset.optionalZero='true';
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
function run(id,fn){const update=()=>{try{fn()}catch(error){byId(id.replace('calc','out')).textContent=localize(error.message)}};const button=byId(id);button.addEventListener('click',update);const panel=button.closest('.panel');if(panel){panel.addEventListener('input',update);panel.addEventListener('change',update);}queueMicrotask(update);}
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
 const inputs={openingBalance:RetireNumbers.read(byId('drawbalance')),monthlyExpense:RetireNumbers.read(byId('drawexpense')),monthlyPension:RetireNumbers.read(byId('drawpension')),annualReturn:byId('drawreturn').value,annualInflation:byId('drawinflation').value,annualPensionGrowth:byId('drawpensiongrowth').value,maxYears:byId('drawyears').value};const care=RetireHealthcare.readCare(thCarePrefix);inputs.healthcare=care.healthcareEnabled?care.healthcare:null;inputs.retirementAge=Number(byId('retire').value);const r=RetireAsiaThailandStatutory.retirementDrawdown(inputs),z=RetireAsiaThailandStatutory.retirementDrawdown({...inputs,annualReturn:0});const points=q=>[[0,q.openingBalanceTHB],...q.rows.filter((a,i)=>a.month%12===0||i===q.rows.length-1).map(a=>[a.month/12,a.closingBalanceTHB])];globalThis.RetireReturnGraph?.(byId('drawout'),[{label:inputs.annualReturn+'%',points:points(r),shortfall:r.depletedAtMonth===null?null:r.depletedAtMonth/12},{label:'0%',points:points(z),shortfall:z.depletedAtMonth===null?null:z.depletedAtMonth/12}],{end:Number(inputs.maxYears),title:msg('Retirement savings (THB) by year','เงินออมหลังเกษียณ (บาท) ตามปี'),shortfall:msg('Depletion (years)','เงินหมด (ปี)'),none:msg('Not reached','ไม่ถึง')});
 thCarePanel.hidden=!care.healthcareEnabled;if(care.healthcareEnabled){const c=RetireHealthcare.careLabels('th',isThai()?'th':'en'),base=RetireAsiaThailandStatutory.retirementDrawdown({...inputs,healthcare:{...care.healthcare,careCost:0,careBenefit:0}});globalThis.RetireReturnGraph(thCareAnchor,[{label:c[14],points:points(r),shortfall:r.depletedAtMonth===null?null:r.depletedAtMonth/12},{label:c[15],points:points(base),shortfall:base.depletedAtMonth===null?null:base.depletedAtMonth/12}],{title:c[16]+' (THB)',none:msg('Not reached','ไม่ถึง'),shortfall:msg('Depletion (years)','เงินหมด (ปี)'),end:Number(inputs.maxYears)});}
 byId('drawout').textContent=r.depletedAtMonth?msg('Funds are projected to deplete after ','คาดว่าเงินจะหมดภายใน ')+r.depletedAtMonth+msg(' months (',' เดือน (')+(r.depletedAtMonth/12).toFixed(1)+msg(' years) under these assumptions.',' ปี) ภายใต้สมมติฐานนี้'):msg('Funds remain after ','หลังจาก ')+r.yearsSimulated.toFixed(1)+msg(' years: ',' ปี คาดว่าจะยังมีเงินเหลือ ')+baht(r.finalBalanceTHB)+'.';
});
window.RetireAsiaThailandRefreshStatutoryOutputs=()=>{const care=RetireHealthcare.readCare(thCarePrefix);thCareMount(care);
 const pairs=[['s33out','s33calc'],['s39out','s39calc'],['s40out','s40calc'],['nsfout','nsfcalc'],['pvdout','pvdcalc'],['drawout','drawcalc']];
 for(const [out,button] of pairs)if(byId(out).textContent.trim())byId(button).click();
};
