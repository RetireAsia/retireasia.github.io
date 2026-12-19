const assert=require('node:assert/strict'),{project}=require('../shared/my-epf-access.js');
const d={age:50,years:0,balance:100000,salary:1000,epf:20,growth:0,rate:0,flexible:10000,emas:0};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
let count=0;
function test(name,fn){fn();console.log('PASS '+name);count++}
test('pre-55 flexible only',()=>{let r=project(d);near(r.accessible,10000);near(r.locked,90000);});
test('age 55 release',()=>{let r=project({...d,years:5});near(r.accessible,112000);near(r.locked,0);});
test('post-55 contributions locked',()=>{let r=project({...d,years:6});near(r.accessible,112000);near(r.locked,2400);});
test('age 60 full release',()=>{let r=project({...d,years:10});near(r.accessible,124000);near(r.locked,0);});
test('existing Emas',()=>{let r=project({...d,age:57,flexible:0,emas:25000,years:0});near(r.accessible,75000);near(r.locked,25000);});
test('existing Emas released age 60',()=>{let r=project({...d,age:57,flexible:0,emas:25000,years:3});near(r.accessible,107200);near(r.locked,0);});
test('post-60 contribution available',()=>{let r=project({...d,age:60,flexible:0,years:1});near(r.accessible,102400);});
test('compound total reconciles',()=>{let r=project({...d,years:7,rate:5.5,growth:3});near(r.total,r.accessible+r.locked);const rr=1.055**(1/12);let b=d.balance;for(let m=0;m<84;m++)b=b*rr+200*1.03**Math.floor(m/12);near(r.total,b);});
test('invalid breakdown',()=>assert.throws(()=>project({...d,flexible:100001}),RangeError));
test('ineligible Emas input',()=>assert.throws(()=>project({...d,emas:1000}),RangeError));
console.log(count+' tests PASS');