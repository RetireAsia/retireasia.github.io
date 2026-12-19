(function(root){'use strict';
root.RetireReturnGraph=function(anchor,series,labels){let panel=anchor.nextElementSibling?.matches('[data-return-graph]')?anchor.nextElementSibling:null;if(!panel){panel=document.createElement('section');panel.dataset.returnGraph='';anchor.after(panel);}panel.replaceChildren();const title=document.createElement('h3');title.textContent=labels.title;panel.append(title);const metrics=document.createElement('div');metrics.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px;margin:12px 0';for(const s of series){const m=document.createElement('div');m.style.cssText='padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:var(--hero,#f1f5f9)';const label=document.createElement('small');label.textContent=s.label;const value=document.createElement('strong');value.style.cssText='display:block;font-size:1.3rem';const start=s.points[0][0];value.textContent=s.shortfall==null?labels.none:(()=>{const months=Math.max(0,Math.round((s.shortfall-start)*12));return Math.floor(months/12)+' y '+months%12+' mo'})();m.append(label,value);metrics.append(m)}panel.append(metrics);const ns='http://www.w3.org/2000/svg',
svg=document.createElementNS(ns,'svg');
const currency=labels.title.match(/\b(MYR|SGD|IDR|THB|PHP|VND|HKD|TWD|KRW|JPY)\b/)?.[1]||
(location.pathname.includes('/thailand')?'THB':'MYR');
const locale=document.documentElement.lang||'en';
const fmt=v=>new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(v);
const compact=v=>new Intl.NumberFormat(locale,{notation:'compact',maximumFractionDigits:1}).format(v);
const start=Math.min(...series.map(s=>s.points[0][0]));
const end=labels.end??Math.max(...series.map(s=>s.points.at(-1)[0]));
const values=series.flatMap(s=>s.points.map(p=>p[1]));
const max=Math.max(1,...values),min=Math.min(0,...values);
const left=155,right=485,top=30,bottom=260;
const x=a=>left+(right-left)*(a-start)/Math.max(1,end-start);
const y=b=>bottom-(bottom-top)*(b-min)/(max-min);
const colors=['#047857','#64748b','#2563eb','#b45309','#9333ea'];
const axisLabels={
 en:['Years from retirement','Age','Asset value'],
 ms:['Tahun selepas persaraan','Umur','Nilai aset'],
 id:['Tahun setelah pensiun','Usia','Nilai aset'],
 th:['ปีหลังเกษียณ','อายุ','มูลค่าสินทรัพย์'],
 vi:['Số năm sau nghỉ hưu','Tuổi','Giá trị tài sản'],
 fil:['Taon mula sa pagreretiro','Edad','Halaga ng asset'],
 zh:['退休後年數','年齡','資產價值'],
 ko:['은퇴 후 경과 연수','나이','자산 가치'],
 ja:['退職後の年数','年齢','資産価値']
};
const words=axisLabels[locale.split('-')[0]]||axisLabels.en;
svg.setAttribute('viewBox','0 0 640 315');
svg.setAttribute('role','img');
svg.setAttribute('aria-label',labels.title);
svg.style.cssText='width:100%;height:auto;display:block;background:#fff;border-radius:8px';
function node(tag,attrs,txt){
 const e=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
 if(txt!==undefined)e.textContent=txt;
 svg.append(e);return e;
}
for(let i=0;i<=4;i++){
 const b=min+(max-min)*i/4;
 node('line',{x1:left,x2:right,y1:y(b),y2:y(b),stroke:'#dbe2ea'});
 node('text',{x:left-8,y:y(b)+4,'text-anchor':'end','font-size':11,fill:'#475569'},compact(b));
 const a=start+(end-start)*i/4;
 node('line',{x1:x(a),x2:x(a),y1:top,y2:bottom,stroke:'#edf2f7'});
 node('text',{x:x(a),y:280,'text-anchor':'middle','font-size':11,fill:'#475569'},Number(a.toFixed(1)));
}
node('text',{x:320,y:307,'text-anchor':'middle','font-size':12,fill:'#334155'},start>=18?words[1]:words[0]);
node('text',{transform:'translate(15 145) rotate(-90)','text-anchor':'middle','font-size':12,fill:'#334155'},words[2]+' ('+currency+')');
series.forEach((s,i)=>{
 node('polyline',{
 points:s.points.map(p=>x(p[0])+','+y(p[1])).join(' '),
 fill:'none',stroke:colors[i%colors.length],
 'stroke-width':2.8,'stroke-dasharray':i?'5 3':'none'
 });
});
for(const side of [0,1]){
 const endpoints=series.map((s,i)=>{
 const p=side?s.points.at(-1):s.points[0];
 return {p,i,py:y(p[1]),labelY:y(p[1])};
 }).sort((a,b)=>a.py-b.py);
 endpoints.forEach((e,i)=>{
 e.labelY=Math.max(top+8,e.py,i?endpoints[i-1].labelY+17:top+8);
 });
 for(let i=endpoints.length-1;i>=0;i--){
 endpoints[i].labelY=Math.min(endpoints[i].labelY,i===endpoints.length-1?bottom-8:endpoints[i+1].labelY-17);
 }
 endpoints.forEach(e=>{
 const px=x(e.p[0]),color=colors[e.i%colors.length];
 const lx=side?right+12:left-12;
 node('circle',{cx:px,cy:e.py,r:3.5,fill:color});
 node('line',{x1:px,y1:e.py,x2:lx,y2:e.labelY,stroke:color,'stroke-width':1});
 node('text',{x:lx+(side?3:-3),y:e.labelY+4,
 'text-anchor':side?'start':'end',
 'font-size':11,'font-weight':600,fill:color},fmt(e.p[1]));
 });
}
panel.append(svg);series.forEach((s,i)=>{const p=document.createElement('p');p.style.cssText='font-size:14px;margin:6px 0';p.style.color=colors[i%colors.length];p.textContent=(i?'– – ':'━━ ')+s.label+' · '+labels.shortfall+': '+(s.shortfall==null?labels.none:s.shortfall.toFixed(1));panel.append(p);});};
})(globalThis);

/* V2.4 Explicit Calendar Graph Adapter */
(function(root){
  const legacy=root.RetireReturnGraph;

  root.RetireReturnGraph=function(anchor,series,labels){
    if(!labels.calendar||!root.RetireFinancialChart)
      return legacy(anchor,series,labels);

    const FC=root.RetireFinancialChart;
    const cfg=labels.calendar;

    let panel=anchor.nextElementSibling?.matches('[data-return-graph]')
      ?anchor.nextElementSibling:null;

    if(!panel){
      panel=document.createElement('section');
      panel.dataset.returnGraph='';
      anchor.after(panel);
    }

    panel.replaceChildren();

    const graph=document.createElement('div');
    panel.append(graph);

    FC.render(graph,series.map((s,i)=>({
      label:s.label,
      key:i===0?'total':'noReturn',
      dash:i>0,
      points:s.points.map(([coordinate,value])=>[
        coordinate-cfg.origin,value
      ])
    })),{
      currency:cfg.currency,
      baseYear:cfg.baseYear,
      title:labels.title
    });

    for(const s of series){
      const note=document.createElement('p');
      note.textContent=s.label+' · '+labels.shortfall+': '+
        (s.shortfall==null?labels.none:s.shortfall.toFixed(1));
      panel.append(note);
    }
  };
})(globalThis);
