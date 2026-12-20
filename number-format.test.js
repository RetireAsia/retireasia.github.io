const a=require('node:assert/strict'),n=require('./number-format');
for(const [raw,formatted] of [['10000000','10,000,000'],['500000000','500,000,000'],['6789.50','6,789.50'],['0','0'],['12.','12.']]){a.equal(n.format(raw),formatted);a.equal(n.parse(formatted),Number(raw));}
for(const bad of ['', '1e6','1,00','1.2.3','-1','abc'])a.ok(Number.isNaN(n.parse(bad)));
a.equal(n.display(1234567.5),'1,234,567.50');console.log('Number formatting assertions passed');

const listeners={};const e={dataset:{optionalZero:'true'},value:'0',type:'number',min:'0',max:'999999999',required:false,selectionStart:0,setCustomValidity(msg){this.validationMessage=msg},addEventListener(name,fn){listeners[name]=fn},setSelectionRange(s){this.selectionStart=s}};
n.attach(e);a.equal(e.value,'');a.equal(n.read(e),0);e.value='1234567.89';e.selectionStart=e.value.length;listeners.input();a.equal(e.value,'1,234,567.89');a.equal(n.read(e),1234567.89);n.write(e,0);a.equal(e.value,'');a.equal(n.read(e),0);n.attach(e);a.equal(e.dataset.max,'999999999');console.log('Interactive currency formatting and reset assertions passed');
