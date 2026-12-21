/* V2.6: local session state; never receives financial values. */
(function(root){
'use strict';
function createSession(emit){
 let mode='fresh', fields=new Set(), elapsed=0, last=0, activity=0, visible=true, counted=false, started=false;
 let screen=0; function clear(next,t){mode=next;fields.clear();elapsed=0;counted=false;started=false;last=t;activity=t;}
 function tick(t){
   if(t<last)return;
   const end=Math.min(t,activity+120000);
   if(visible&&end>last){screen+=end-last;if(started)elapsed+=end-last;}
   last=t;
   if(started&&!counted&&elapsed>=(mode==='repeat'?15000:30000)){counted=true;emit('qualified_usage');}
   // Expiry must not move the activity clock and restart screen time.
   if(t-activity>=120000 && (started||fields.size)){
     const previous=activity;
     clear('repeat',t);
     activity=previous;
   }
 }
 return {
   input(t,id,mandatory){tick(t);if(!visible)return;activity=t;
     if(mode==='repeat'&&!started){if(mandatory&&id)fields.add(id);if(fields.size>=2){started=true;elapsed=0;}}
     else if(!started){started=true;elapsed=0;}
   },
   interact(t){tick(t);if(visible)activity=t;},
   reset(t){tick(t);clear('fresh',t);},
   visibility(t,value){tick(t);if(value&&!visible){activity=t;}visible=value;last=t;},
   tick,
   drainScreenTime(){const seconds=Math.floor(screen/1000);screen-=seconds*1000;return seconds;},
   state(){return {mode,elapsed,counted,started,mandatoryCount:fields.size};}
 };
}
if(typeof module!=='undefined')module.exports={createSession};else root.RetireUsageSession=Object.freeze({createSession});
})(globalThis);
