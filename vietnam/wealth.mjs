export function projectWealth({years,cash,investment,inflation=0}){
 if(!Number.isInteger(years)||years<0||years>100||!Number.isFinite(inflation)||inflation<=-1)throw new RangeError("Invalid horizon or inflation");
 for(const p of [cash,investment]){if(!p||![p.balance,p.addition,p.returnRate,p.fee??0].every(Number.isFinite)||p.balance<0||p.addition<0||p.returnRate< -1||(p.fee??0)<0||(p.fee??0)>1)throw new RangeError("Invalid wealth inputs");}
 let c=cash.balance,i=investment.balance;const rows=[];
 for(let year=0;year<=years;year++){
 if(year){c=c*(1+cash.returnRate)+cash.addition;i=i*(1+investment.returnRate)*(1-(investment.fee??0))+investment.addition;}
 const total=c+i,real=total/(1+inflation)**year;
 if(![c,i,total,real].every(Number.isFinite))throw new RangeError("Projection overflow");
 rows.push({year,cash:c,investment:i,total,real});
 }
 return rows;
}
