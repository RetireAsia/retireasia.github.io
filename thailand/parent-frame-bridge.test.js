'use strict';

const assert = require('node:assert/strict');
const { installThailandFrameHeightBridge } = require('./parent-frame-bridge.js');

const trustedWindow = {};
const otherWindow = {};
const frame = { contentWindow: trustedWindow };
const target = { style: { height: '0px' } };
let listener;
const host = {
  addEventListener(type, fn) { assert.equal(type, 'message'); listener = fn; },
  removeEventListener(type, fn) { assert.equal(type, 'message'); assert.equal(fn, listener); listener = null; }
};

assert.throws(
  () => installThailandFrameHeightBridge({ frame, target, host: { addEventListener() {} } }),
  TypeError,
  'require a removable event listener'
);
assert.throws(
  () => installThailandFrameHeightBridge({ frame: {}, target, host }),
  TypeError,
  'require an iframe contentWindow'
);
assert.throws(
  () => installThailandFrameHeightBridge({ frame, target: {}, host }),
  TypeError,
  'require a styled target'
);

const uninstall = installThailandFrameHeightBridge({ frame, target, host });
const send = (source, data, origin = 'null') => listener({ source, data, origin });

send(otherWindow, { type: 'retireasia:thailand-frame-height', height: 2200 });
assert.equal(target.style.height, '0px', 'reject messages from another window');

send(trustedWindow, { type: 'other', height: 2200 });
assert.equal(target.style.height, '0px', 'reject unexpected message types');

send(trustedWindow, null);
assert.equal(target.style.height, '0px', 'reject missing message data');

send(trustedWindow, { type: 'retireasia:thailand-frame-height' });
assert.equal(target.style.height, '0px', 'reject missing height');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: '2200' });
assert.equal(target.style.height, '0px', 'reject non-numeric heights');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: NaN });
assert.equal(target.style.height, '0px', 'reject NaN');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: Infinity });
assert.equal(target.style.height, '0px', 'reject positive infinity');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: -Infinity });
assert.equal(target.style.height, '0px', 'reject negative infinity');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: 2100.2 });
assert.equal(target.style.height, '2101px', 'round fractional heights up');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: 100 });
assert.equal(target.style.height, '1400px', 'clamp too-small heights');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: 12000 });
assert.equal(target.style.height, '10000px', 'clamp too-large heights');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: 1400 });
assert.equal(target.style.height, '1400px', 'accept minimum boundary');

send(trustedWindow, { type: 'retireasia:thailand-frame-height', height: 10000 });
assert.equal(target.style.height, '10000px', 'accept maximum boundary');

uninstall();
assert.equal(listener, null, 'uninstall removes the listener');

console.log('TH33 parent-frame bridge: 15 assertions passed');
