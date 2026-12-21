const origin='https://retireasia.ownmypace.com';
const markets=new Set(['my','sg','id','th','ph','vn','hk','tw','kr','jp']);
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin','Cache-Control':'no-store'};
const json=(body,status=200,publicRead=false)=>Response.json(body,{status,headers:publicRead?{...headers,'Access-Control-Allow-Origin':'*'}:headers});
async function refresh(db){
 await db.prepare(`INSERT INTO public_stats(id,visitors,uses,countries,updated_at)
 SELECT 1,(SELECT COUNT(*) FROM visitors)+COALESCE((SELECT visitors FROM historical_baseline WHERE id=1),0),
 (SELECT COUNT(*) FROM qualified_uses)+COALESCE((SELECT completed_calculations FROM historical_baseline WHERE id=1),0),
 (SELECT COUNT(*) FROM (SELECT country_code FROM countries UNION SELECT country_code FROM historical_countries)),?
 ON CONFLICT(id) DO UPDATE SET visitors=excluded.visitors,uses=excluded.uses,countries=excluded.countries,updated_at=excluded.updated_at`).bind(new Date().toISOString()).run();
}
export default {
 async fetch(req,env){
  const path=new URL(req.url).pathname;
  if(req.method==='OPTIONS'&&req.headers.get('Origin')===origin)return new Response(null,{status:204,headers});
  try{
   if(req.method==='GET'&&(path==='/'||path==='/stats')){
    const row=await env.DB.prepare('SELECT visitors,uses,countries,updated_at FROM public_stats WHERE id=1').first();
    return row?json({status:'ok',visitors:row.visitors,uses:row.uses,countries:row.countries,markets:10,updatedAt:row.updated_at},200,true):json({status:'unavailable'},503,true);
   }
   if(path!=='/collect'||req.method!=='POST')return json({status:'not_found'},404);
   if(req.headers.get('Origin')!==origin||req.headers.get('Sec-GPC')==='1'||req.headers.get('DNT')==='1')return json({status:'forbidden'},403);
   if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({status:'invalid'},415);
   const reader=req.body?.getReader();if(!reader)return json({status:'invalid'},400);
   let size=0,raw='';const decoder=new TextDecoder();
   while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024){await reader.cancel();return json({status:'too_large'},413);}raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();
   let b;try{b=JSON.parse(raw);}catch{return json({status:'invalid'},400);}
   if(!b||Object.keys(b).sort().join(',')!=='event,eventId,market,visitor'||!uuid.test(b.visitor)||!uuid.test(b.eventId)||!['visit','qualified_usage'].includes(b.event)||!(b.event==='visit'?b.market==='none':markets.has(b.market)))return json({status:'invalid'},400);
   // Require an edge rate-limit binding before accepting public writes.
   if(!env.COLLECT_LIMIT)return json({status:'collector_not_configured'},503);
   const limit=await env.COLLECT_LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'});
   if(!limit.success)return json({status:'rate_limited'},429);
   const now=new Date().toISOString(),country=req.cf?.country;
   const statements=[env.DB.prepare('INSERT INTO visitors(visitor_id,first_seen,last_seen) VALUES(?,?,?) ON CONFLICT(visitor_id) DO UPDATE SET last_seen=excluded.last_seen').bind(b.visitor,now,now)];
   if(typeof country==='string'&&/^[A-Z]{2}$/.test(country)&&!['XX','T1'].includes(country))statements.push(env.DB.prepare('INSERT OR IGNORE INTO countries(country_code,first_seen) VALUES(?,?)').bind(country,now));
   if(b.event==='qualified_usage')statements.push(env.DB.prepare('INSERT OR IGNORE INTO qualified_uses(event_id,market,created_at) VALUES(?,?,?)').bind(b.eventId,b.market,now));
   await env.DB.batch(statements);
   return json({status:'ok'});
  }catch{return json({status:'unavailable'},503);}
 },
 async scheduled(event,env,ctx){ctx.waitUntil(refresh(env.DB));}
};
export {refresh};
