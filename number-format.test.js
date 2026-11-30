const a=require('node:assert/strict'),n=require('./number-format');
for(const [raw,formatted] of [['10000000','10,000,000'],['500000000','500,000,000'],['6789.50','6,789.50'],['0','0'],['12.','12.']]){a.equal(n.format(raw),formatted);a.equal(n.parse(formatted),Number(raw));}
for(const bad of ['', '1e6','1,00','1.2.3','-1','abc'])a.ok(Number.isNaN(n.parse(bad)));
a.equal(n.display(1234567.5),'1,234,567.50');console.log('Number formatting assertions passed');
