'use strict';

/**
 * Load the Thailand calculator into the opaque-origin iframe as srcdoc.
 * The parent fetches only allowlisted same-origin assets, so the parent
 * service worker can serve them from its cache while offline. The iframe
 * remains sandboxed without allow-same-origin and has no external requests.
 */
(function(root){
  const ALLOWED_SCRIPTS=new Set([
    'excel-export.js','engine.js','eligibility.js','statutory.js',
    'app.js','return-graph.js','statutory-ui.js','multi-assets.js','frame-height.js'
  ]);

  function installThailandIframeLoader(options){
    const frame=options&&options.frame;
    const host=options&&options.host;
    if(!frame||!host||typeof host.fetch!=='function'||typeof host.DOMParser!=='function'){
      throw new TypeError('Thailand iframe and parent fetch/DOMParser are required');
    }
    let loaded=false;
    let loading=null;

    async function buildSrcdoc(){
      const pageUrl=new URL('./thailand/index.html',host.location.href);
      const response=await host.fetch(pageUrl.href,{cache:'no-cache'});
      if(!response.ok)throw new Error('Thailand page could not be loaded ('+response.status+')');
      const source=await response.text();
      const doc=new host.DOMParser().parseFromString(source,'text/html');
      const scripts=Array.from(doc.querySelectorAll('script[src]'));
      await Promise.all(scripts.map(async script=>{
        const url=new URL(script.getAttribute('src'),pageUrl);
        const filename=url.pathname.split('/').pop();
        const allowedLocal=ALLOWED_SCRIPTS.has(filename)&&url.pathname===new URL(filename,pageUrl).pathname;
        const allowedHealthcare=url.pathname===new URL('../shared/healthcare-classic.js',pageUrl).pathname;
        const allowedChart=url.pathname===new URL('../shared/financial-chart.js',pageUrl).pathname;
        const allowedNumbers=url.pathname===new URL('../number-format.js',pageUrl).pathname;
        if(url.origin!==host.location.origin||url.search||url.hash||!(allowedLocal||allowedHealthcare||allowedNumbers||allowedChart)){
          throw new Error('Thailand page requested a non-allowlisted script');
        }
        const asset=await host.fetch(url.href,{cache:'no-cache'});
        if(!asset.ok)throw new Error('Thailand asset could not be loaded: '+filename);
        const code=await asset.text();
        script.removeAttribute('src');
        script.textContent=code;
      }));
      return '<!doctype html>'+doc.documentElement.outerHTML;
    }

    function load(){
      if(loaded)return Promise.resolve();
      if(loading)return loading;
      loading=(async()=>{
        const srcdoc=await buildSrcdoc();
        await new Promise((resolve,reject)=>{
          const timer=host.setTimeout(()=>reject(new Error('Thailand iframe load timed out')),15000);
          frame.addEventListener('load',()=>{host.clearTimeout(timer);resolve();},{once:true});
          frame.srcdoc=srcdoc;
        });
        loaded=true;
      })().catch(error=>{loading=null;throw error;});
      return loading;
    }
    return load;
  }

  if(typeof module!=='undefined'&&module.exports)module.exports={installThailandIframeLoader};
  else root.installThailandIframeLoader=installThailandIframeLoader;
})(typeof globalThis!=='undefined'?globalThis:this);
