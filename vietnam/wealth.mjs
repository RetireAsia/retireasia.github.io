export function projectWealth({years,cash,investment,unitTrust={balance:0,addition:0,returnRate:0},shares={balance:0,addition:0,returnRate:0},inflation=0}){
 if(!Number.isInteger(years)||years<0||years>100||!Number.isFinite(inflation)||inflation<=-1)throw new RangeError("Invalid horizon or inflation");
 for(const p of [cash,investment,unitTrust,shares]){if(!p||![p.balance,p.addition,p.returnRate,p.fee??0].every(Number.isFinite)||p.balance<0||p.addition<0||p.returnRate< -1||(p.fee??0)<0||(p.fee??0)>1)throw new RangeError("Invalid wealth inputs");}
 let c=cash.balance,i=investment.balance,u=unitTrust.balance,s=shares.balance;const rows=[];
 for(let year=0;year<=years;year++){
 if(year){c=c*(1+cash.returnRate)+cash.addition;i=i*(1+investment.returnRate)*(1-(investment.fee??0))+investment.addition;u=u*(1+unitTrust.returnRate)+unitTrust.addition;s=s*(1+shares.returnRate)+shares.addition;}
 const total=c+i+u+s,real=total/(1+inflation)**year;
 if(![c,i,total,real].every(Number.isFinite))throw new RangeError("Projection overflow");
 rows.push({year,cash:c,investment:i,unitTrust:u,shares:s,total,real});
 }
 return rows;
}
