const assert=require('node:assert/strict'),{contribution:c}=require('./cpf');
assert.deepEqual(c(30,10000,2026),{total:2960,oa:1840.23,sa:479.82,ra:0,ma:639.95,rate:37});
for(const yr of [2026,2027])for(const age of [16,35,36,45,46,50,51,55,56,60,61,65,66,70,71]){const x=c(age,5000,yr);assert.equal(Math.round((x.oa+x.sa+x.ra+x.ma)*100),x.total*100);}
assert.equal(c(56,5000,2026).total,1700);assert.equal(c(56,5000,2027).total,1775);assert.equal(c(61,5000,2027).total,1300);assert.throws(()=>c(30,750,2026));console.log('CPF contribution assertions passed.');
const {projectPre55}=require('./cpf');
const q=projectPre55({age:30,years:1,wage:5000,oa:10000,sa:0,ma:0})[1];
assert.equal(q.paid,22200);assert.ok(Math.abs(q.oa-(10000+12*c(30,5000,2026).oa+.025*(10000+5.5*c(30,5000,2026).oa)))<1e-8);
assert.ok(Math.abs(q.oa+q.sa+q.ma-10000-q.paid-q.interest)<1e-8);
assert.throws(()=>projectPre55({age:54,years:2,wage:5000}));
console.log('Pre-55 projection assertions passed.');
const {routeAccounts:r}=require('./cpf');
assert.deepEqual(r({oa:100000,sa:150000,ma:50000},55,220400,79000,{},true),{oa:29600,sa:0,ra:220400,ma:50000});
assert.deepEqual(r({oa:10000,sa:250000,ma:79000},55,220400,79000,{},true),{oa:39600,sa:0,ra:220400,ma:79000});
assert.deepEqual(r({oa:10000,sa:0,ra:220000,ma:79000},56,220400,79000,{oa:100,ra:300,ma:300}),{oa:10300,sa:0,ra:220400,ma:79000});
assert.deepEqual(r({oa:0,sa:100,ma:79000},40,220400,79000,{ma:500}),{oa:0,sa:600,ra:0,ma:79000});
assert.deepEqual(r({oa:10000,sa:0,ra:100000,ma:0},56,220400,79000),{oa:10000,sa:0,ra:100000,ma:0});
console.log('Five account-routing assertions passed.');
const {project,monthlyInterest}=require('./cpf');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
close(monthlyInterest({ra:30000,oa:20000,sa:0,ma:10000},56).ra,1800/12+200/12);
close(monthlyInterest({ra:0,oa:30000,sa:0,ma:0},56).ra,400/12);
const rows=project({age:54,years:3,wage:5000,sa:150000,oa:100000,ma:79000,frs:220400,bhs:79000});
assert.equal(rows[1].sa,0);close(rows[1].ra,220400+(220400*.04+30000*.02+30000*.01)/12);assert.ok(rows[2].ra>rows[1].ra);
for(let i=1;i<rows.length;i++){let sum=r=>r.oa+r.sa+r.ra+r.ma;close(sum(rows[i])-sum(rows[i-1]),rows[i].paid-rows[i-1].paid+rows[i].interest);}
assert.equal(r({ma:80000},40,220400,79000,{ma:100}).ma,80000);
console.log('Integrated projection assertions passed.');

const base={years:1,wage:5000,frs:220400,bhs:79000};
for(const [age,birthMonth,expected] of [[53,6,22200],[54,6,21300],[54,12,22200],[55,6,20400]])close(project({...base,age,birthMonth})[1].paid,expected);
for(let age=16;age<65;age++)for(let birthMonth=1;birthMonth<=12;birthMonth++){const rr=project({...base,age,birthMonth,years:65-age});for(let j=1;j<rr.length;j++){const a=rr[j],b=rr[j-1],sum=x=>x.oa+x.sa+x.ma+x.ra;close(sum(a)-sum(b),a.paid-b.paid+a.interest);assert.ok(a.age<55||a.sa===0);}}
console.log('588 birthday/cohort projections passed.');
