import {test} from 'node:test';import assert from 'node:assert/strict';import {longevity} from './longevity.mjs';
const base={capital:120000,withdrawal:10000};
test('12 full months',()=>assert.equal(longevity(base).monthsFunded,12));
test('partial month',()=>assert.equal(longevity({...base,capital:125000}).monthsFunded,12));
test('pension offsets expenses',()=>assert.equal(longevity({...base,pension:5000}).monthsFunded,24));
test('fully funded by pension',()=>assert.equal(longevity({...base,pension:10000}).monthsFunded,null));
test('zero capital',()=>assert.equal(longevity({...base,capital:0}).monthsFunded,0));
test('inflation reduces duration',()=>assert.ok(longevity({...base,capital:240000,inflation:10}).monthsFunded<24));
test('invalid capital',()=>assert.throws(()=>longevity({...base,capital:-1})));
