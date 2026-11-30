'use strict';
const PREFIX='retireasia:'+self.registration.scope+':';
const CACHE=PREFIX+'v1.3.7-production';
const ASSETS=['./','./index.html','./style.css','./number-format.js','./excel-export.js','./analytics.js','./analytics-config.js','./model.js','./app.js','./countries.js','./cpf.js','./sg.js','./sg-sustain.js','./bpjs.js','./id.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const urls=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;const shell=e.request.mode==='navigate'&&(u.pathname===new URL('./',self.registration.scope).pathname||u.pathname===new URL('index.html',self.registration.scope).pathname);if(!shell&&!urls.has(u.href))return;e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(shell?new URL('index.html',self.registration.scope).href:e.request);return hit||fetch(e.request)}))});
