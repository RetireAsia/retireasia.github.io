(function(root){'use strict';
function project({age,years,balance,salary,epf,growth,rate,flexible=0,emas=0}){
 const values=[age,years,balance,salary,epf,growth,rate,flexible,emas];
 if(!values.every(Number.isFinite)||!Number.isInteger(age)||age<18||age>100||!Number.isInteger(years)||years<0||age+years>100||balance<0||salary<0||epf<0||epf>100||growth<=-100||rate<=-100||flexible<0||emas<0||flexible+emas>balance||(age<55&&emas!==0)||(age>=55&&flexible!==0)||(age>=60&&emas!==0))throw new RangeError('Invalid EPF account inputs');
 let unrestricted=age>=60?balance:age>=55?balance-emas:flexible;
 let preserved=age<55?balance-flexible:0,locked=age>=55&&age<60?emas:0;
 const r=(1+rate/100)**(1/12);
 for(let m=0;m<years*12;m++){
  const a=age+Math.floor(m/12);
  const contribution=salary*(1+growth/100)**Math.floor(m/12)*epf/100;
  unrestricted*=r;preserved*=r;locked*=r;
  if(a<55){unrestricted+=contribution*.1;preserved+=contribution*.9;}
  else if(a<60){locked+=contribution;}else unrestricted+=contribution;
  if(age+(m+1)/12===55){unrestricted+=preserved;preserved=0;}
  if(age+(m+1)/12===60){unrestricted+=locked;locked=0;}
 }
 return {retirementAge:age+years,accessible:unrestricted,locked:preserved+locked,total:unrestricted+preserved+locked};
}
if(typeof module!=='undefined'&&module.exports){module.exports={project};return;}
root.RetireMyEPFAccess={project};
const $=id=>document.getElementById(id), section=$('myEpfAccess');if(!section)return;
const age=$('myEpfAge'),flex=$('myEpfFlexible'),emas=$('myEpfEmas'),out=$('myEpfAccessResult'),cash=n=>'RM '+Math.round(n).toLocaleString('en-MY');
function render(){
 const a=age.valueAsNumber;
 flex.disabled=!(a<55);emas.disabled=!(a>=55&&a<60);
 try{
 if(!age.validity.valid||!Number.isFinite(a))throw new Error();
 const v=project({...p,age:a,flexible:flex.disabled?0:RetireNumbers.read(flex),emas:emas.disabled?0:RetireNumbers.read(emas)});
 out.textContent='Age '+v.retirementAge+' · Generally accessible: '+cash(v.accessible)+' · Restricted: '+cash(v.locked)+' · Total: '+cash(v.total);
 }catch{out.textContent='Check age and account balances. Account amounts must not exceed the existing EPF balance.';}
}
for(const el of [flex,emas]){RetireNumbers.attach(el);RetireNumbers.optional(el);}
section.addEventListener('input',render);$('inputs').addEventListener('input',render);$('reset').addEventListener('click',()=>queueMicrotask(()=>{age.value=45;RetireNumbers.write(flex,0);RetireNumbers.write(emas,0);render();}));render();
})(globalThis);
