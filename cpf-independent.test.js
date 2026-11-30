const assert=require('node:assert/strict');
const {project,contribution}=require('./cpf');
// Independent calendar-year total: apply the new bracket after the birthday.
const expectedRate=(age,year)=>age<55?37:age<60?(year===2026?34:35.5):age<65?(year===2026?25:26):age<70?16.5:12.5;
let checks=0;
for(let age=16;age<65;age++)for(let birthday=1;birthday<=12;birthday++)for(const wage of [751,5000,8000,10000]){
 const r=project({age,birthMonth:birthday,years:65-age,wage,frs:220400,bhs:79000});
 let total=0;
 for(let y=0;y<r.length-1;y++){
  const a=age+y,year=2026+y;
  total+=birthday*Math.round(Math.min(wage,8000)*expectedRate(a,year)/100)+(12-birthday)*Math.round(Math.min(wage,8000)*expectedRate(a+1,year)/100);
  assert.equal(r[y+1].paid,total,`${age}/${birthday}/${wage}/${year}`);checks++;
 }
}
assert.equal(contribution(30,10000,2026).total,2960);
console.log(`${checks} independent annual cumulative contribution checks passed (2,352 cohorts).`);
