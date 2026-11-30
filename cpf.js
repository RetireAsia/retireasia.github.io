(function(root){'use strict';
const bands=[35,45,50,55,60,65,70,Infinity];
const ratios=[[.1621,.2162],[.1891,.2432],[.2162,.2702],[.3108,.2837],[.3382,.3088],[.44,.42],[.303,.6363],[.08,.84]];
function contribution(age,wage,year){if(!Number.isFinite(age)||age<16||!Number.isFinite(wage)||wage<=750||year<2026)throw Error('Supported monthly wages must exceed S$750; age 16+; year 2026+.');const i=bands.findIndex(b=>age<=b);const rate=(year===2026?[37,37,37,37,34,25,16.5,12.5]:[37,37,37,37,35.5,26,16.5,12.5])[i];const total=Math.round(Math.min(wage,8000)*rate/100);const [s,m]=year>=2027&&i===4?[.3661,.2957]:year>=2027&&i===5?[.4615,.4038]:ratios[i];const cents=Math.round(total*100),ma=Math.round(cents*m),sr=Math.round(cents*s);return {total,oa:(cents-ma-sr)/100,sa:age<=55?sr/100:0,ra:age>55?sr/100:0,ma:ma/100,rate};}
// Illustrative pre-55 projection; limits and retirement transfers not yet integrated.
function projectPre55(p){
 const keys=['oa','sa','ma','ra']; const b=Object.fromEntries(keys.map(k=>[k,p[k]??0]));
 if(!Number.isInteger(p.age)||p.age<16||!Number.isInteger(p.years)||p.years<1||p.age+p.years>55||keys.some(k=>!Number.isFinite(b[k])||b[k]<0)||b.ra!==0||!Number.isFinite(p.wage)||p.wage<=750||!Number.isFinite(p.growth??0)||(p.growth??0)<0) throw Error('Invalid pre-55 projection inputs');
 const rows=[{age:p.age,year:2026,...b,paid:0,interest:0}];let paid=0;
 for(let y=0;y<p.years;y++){
 const age=p.age+y,year=2026+y,wage=p.wage*(1+(p.growth??0)/100)**y,c=contribution(age,wage,year),i={oa:0,sa:0,ma:0,ra:0};
 for(let m=0;m<12;m++){
 let remaining=60000;
 for(const k of ['oa','sa','ma']){const eligible=Math.min(b[k],remaining,k==='oa'?20000:Infinity);remaining-=eligible;i[k]+=(k==='oa'?.025:.04)*b[k]/12;i[k==='oa'?'sa':k]+=eligible*.01/12;}
 for(const k of keys)b[k]+=c[k];paid+=c.total;
 }
 for(const k of keys)b[k]+=i[k];rows.push({age:age+1,year,...b,paid,interest:Object.values(i).reduce((a,v)=>a+v,0)});
 }return rows;
}
// Cash-only simplified account routing; FRS and BHS supplied explicitly.
function routeAccounts(balance,age,frs,bhs,contrib={},turning55=false){
 const b=Object.fromEntries(['oa','sa','ra','ma'].map(k=>[k,balance[k]??0]));
 if(![age,frs,bhs,...Object.values(b)].every(x=>Number.isFinite(x)&&x>=0))throw Error('Invalid account inputs');
 const move=(from,to,amount)=>{b[from]-=amount;b[to]+=amount;};
 if(age>=55){for(const k of ['sa','oa']){if(k==='oa'&&!turning55)break;move(k,'ra',Math.min(b[k],Math.max(0,frs-b.ra)));}move('sa','oa',b.sa);}
 const target=age>=55?'ra':'sa';
 b.oa+=contrib.oa??0;b.ma+=contrib.ma??0;
 const retirement=(contrib.sa??0)+(contrib.ra??0);
 const direct=age>=55?Math.min(retirement,Math.max(0,frs-b.ra)):retirement;
 b[target]+=direct;b.oa+=retirement-direct;
 const overflow=Math.min(contrib.ma??0,Math.max(0,b.ma-bhs));b.ma-=overflow;
 const top=Math.min(overflow,Math.max(0,frs-b[target]));b[target]+=top;b.oa+=overflow-top;
 return b;
}
// Annual-age approximation, explicit cohort limits, no withdrawals or CPF LIFE.
function monthlyInterest(b,age){
 const out={oa:0,sa:0,ra:0,ma:0};let used=0;
 for(const k of ['ra','oa','sa','ma']){
  out[k]+=b[k]*(k==='oa'?.025:.04)/12;
  const eligible=Math.max(0,Math.min(b[k],60000-used,k==='oa'?20000:Infinity));
  const extra=age>=55?Math.min(eligible,Math.max(0,30000-used)):0;
  out[k==='oa'?(age>=55?'ra':'sa'):k]+=(eligible+extra)*.01/12;used+=eligible;
 }return out;
}
function contributionAge(startAge,birthMonth,month){const age=startAge+(month>birthMonth?1:0);return age+(bands.includes(age)?1:0);}
function project(p){
 const keys=['oa','sa','ra','ma'];let b=Object.fromEntries(keys.map(k=>[k,p[k]??0]));
 if(!Number.isInteger(p.age)||p.age<16||!Number.isInteger(p.years)||p.years<1||p.age+p.years>65||![...Object.values(b),p.frs,p.bhs,p.growth??0].every(v=>Number.isFinite(v)&&v>=0)||!Number.isFinite(p.wage)||p.wage<=750||(p.age<55&&b.ra!==0)||(p.age>=55&&b.sa!==0))throw Error('Invalid projection inputs');
 const birthMonth=p.birthMonth??12;if(!Number.isInteger(birthMonth)||birthMonth<1||birthMonth>12)throw Error("Invalid birthday month");
 let paid=0;const rows=[{age:p.age,...b,paid,interest:0}];
 for(let y=0;y<p.years;y++){
 const age=p.age+y,year=2026+y,wage=p.wage*(1+(p.growth??0)/100)**y,i={oa:0,sa:0,ma:0};i.ra=0;
 for(let m=1;m<=12;m++){
 const accountAge=age+(m>=birthMonth?1:0),rateAge=contributionAge(age,birthMonth,m);
 if(age===54&&m===birthMonth)b=routeAccounts(b,55,p.frs,p.bhs,{},true);
 const c=contribution(rateAge,wage,year),mi=monthlyInterest(b,accountAge);
 for(const k of keys)i[k]+=mi[k];b=routeAccounts(b,accountAge,p.frs,p.bhs,c);paid+=c.total;
 }
 if(age===54){const toRA=Math.min(i.sa,Math.max(0,p.frs-b.ra));i.ra+=toRA;i.oa+=i.sa-toRA;i.sa=0;}
 for(const k of keys)b[k]+=i[k];
 rows.push({age:age+1,year,...b,paid,interest:Object.values(i).reduce((a,v)=>a+v,0)});
 }return rows;
}
const api={contributionAge,contribution,projectPre55,routeAccounts,monthlyInterest,project};if(typeof module!=='undefined')module.exports=api;else root.CPFModel=api;
})(globalThis);
