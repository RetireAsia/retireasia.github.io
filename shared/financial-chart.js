(function(root){
'use strict';

const palette={
  total:'#059669',
  bank:'#2563eb',
  unitTrust:'#9333ea',
  shares:'#ea580c',
  otherLiquid:'#0891b2',
  statutory:'#ca8a04',
  restricted:'#dc2626',
  noReturn:'#64748b'
};

const currencies={
  MYR:'RM',SGD:'SGD',IDR:'IDR',THB:'THB',
  PHP:'PHP',VND:'VND',HKD:'HKD',TWD:'TWD',
  KRW:'KRW',JPY:'JPY'
};

const words={
  en:['Calendar year','Asset','Starting value','Ending value'],
  ms:['Tahun kalendar','Aset','Nilai awal','Nilai akhir'],
  'zh-Hans':['年份','资产','初始金额','期末金额'],
  'zh-Hant':['年份','資產','初始金額','期末金額'],
  id:['Tahun kalender','Aset','Nilai awal','Nilai akhir'],
  th:['ปีปฏิทิน','สินทรัพย์','มูลค่าเริ่มต้น','มูลค่าสุดท้าย'],
  fil:['Taon','Asset','Panimulang halaga','Huling halaga'],
  vi:['Năm','Tài sản','Giá trị ban đầu','Giá trị cuối kỳ'],
  ko:['연도','자산','시작 금액','최종 금액'],
  ja:['暦年','資産','開始時の金額','終了時の金額']
};

function calendarYear(offset=0){
  return new Date().getFullYear()+Number(offset);
}

function scaleFor(values,currency){
  const max=Math.max(0,...values.map(Math.abs));
  const divisor=max>=1e9?1e6:1000;
  return {
    divisor,
    label:(currencies[currency]||currency)+
      (divisor===1000?" '000":" '000,000")
  };
}

function niceStep(value){
  if(!Number.isFinite(value)||value<=0)return 1;
  const magnitude=10**Math.floor(Math.log10(value));
  const ratio=value/magnitude;
  const step=[1,2,2.5,5,10].find(n=>n>=ratio);
  return step*magnitude;
}

function bounds(values){
  const min=Math.min(0,...values);
  const max=Math.max(0,...values);
  const step=niceStep((max-min||1)/5);
  return {
    min:Math.floor(min/step)*step,
    max:Math.max(step,Math.ceil(max/step)*step),
    step
  };
}

function normalise(series,baseYear){
  if(!Number.isFinite(baseYear))
    throw Error('Explicit calendar base year required');

  return series.map(s=>{
    const points=s.points.map(([offset,value])=>{
      if(!Number.isFinite(offset)||!Number.isFinite(value))
        throw Error('Invalid chart point');
      return [baseYear+offset,value];
    });
    if(!points.length)throw Error('Empty chart series');
    return {...s,points};
  });
}

function render(container,series,options){
  const {currency,baseYear,title}=options;
  if(!currencies[currency])throw Error('Currency required');

  const data=normalise(series,baseYear);
  const values=data.flatMap(s=>s.points.map(p=>p[1]));
  const scale=scaleFor(values,currency);
  const axis=bounds(values);
  const start=Math.min(...data.map(s=>s.points[0][0]));
  const end=Math.max(start,...data.map(s=>s.points.at(-1)[0]));

  const locale=options.lang||document.documentElement.lang||'en';
  const labels=words[locale]||words.en;
  const fmt=v=>v.toLocaleString('en-US',{
    maximumFractionDigits:2
  });

  const ns='http://www.w3.org/2000/svg';
  const panel=document.createElement('section');
  panel.className='v24-financial-chart';
  panel.style.cssText='margin:24px 0;min-width:0;font-family:Inter,system-ui,-apple-system,sans-serif;color:#243B53;font-size:14px;line-height:1.5';

  const heading=document.createElement('h3');
  heading.textContent=title;
  heading.style.cssText='font:600 18px/1.4 Inter,system-ui,sans-serif;color:#243B53;margin:0 0 12px;letter-spacing:normal';
  panel.append(heading);

  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 720 350');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',title+' — '+scale.label);
  svg.style.cssText='width:100%;height:auto;display:block;background:white;border-radius:10px';

  const left=92,right=685,top=38,bottom=286;
  const x=v=>left+(v-start)/Math.max(1,end-start)*(right-left);
  const y=v=>bottom-(v-axis.min)/(axis.max-axis.min)*(bottom-top);

  function node(tag,attrs,text,parent=svg){
    const el=document.createElementNS(ns,tag);
    Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));
    if(text!==undefined)el.textContent=text;
    parent.append(el);
    return el;
  }

  node('text',{
    x:left,y:20,'font-size':14,
    'font-weight':600,fill:'#243B53'
  },scale.label);

  const tickCount=Math.round((axis.max-axis.min)/axis.step);

  for(let i=0;i<=tickCount;i++){
    const v=axis.min+i*axis.step;
    node('line',{
      x1:left,x2:right,y1:y(v),y2:y(v),
      stroke:'#D4E2DF','stroke-dasharray':'3 3'
    });
    node('text',{
      x:left-10,y:y(v)+4,
      'text-anchor':'end','font-size':12,fill:'#475569'
    },fmt(v/scale.divisor));
  }

  const yearStep=Math.max(1,Math.ceil((end-start)/5));
  const years=[start];

  for(let yr=Math.ceil(start/yearStep)*yearStep;
      yr<end;yr+=yearStep){
    if(yr-start>=yearStep*.6)years.push(yr);
  }

  if(end-years.at(-1)<yearStep*.6&&years.length>1)
    years.pop();

  if(end!==start)years.push(end);

  const displayedYears=new Set();
  for(const yr of years){
    const calendarLabel=Math.round(yr);
    if(displayedYears.has(calendarLabel))continue;
    displayedYears.add(calendarLabel);
    node('line',{
      x1:x(yr),x2:x(yr),y1:top,y2:bottom,
      stroke:'#edf2f7'
    });
    node('text',{
      x:x(yr),y:310,'text-anchor':'middle',
      'font-size':12,fill:'#475569'
    },Math.round(yr));
  }

  node('line',{
    x1:left,x2:right,y1:bottom,y2:bottom,stroke:'#64748b'
  });

  node('text',{
    x:(left+right)/2,y:338,'text-anchor':'middle',
    'font-size':13,fill:'#243B53'
  },labels[0]);

  for(const s of data){
    const color=s.color||palette[s.key]||palette.total;

    node('polyline',{
      points:s.points.map(([yr,v])=>x(yr)+','+y(v)).join(' '),
      fill:'none',stroke:color,
      'stroke-width':s.key==='total'?3.8:2.4,
      'stroke-linejoin':'round',
      'stroke-dasharray':s.dash?'6 4':'none'
    });

    for(const [yr,v] of [s.points[0],s.points.at(-1)]){
      const dot=node('circle',{
        cx:x(yr),cy:y(v),r:4,fill:color
      });
      node('title',{},
        s.label+' · '+Math.round(yr)+' · '+
        currencies[currency]+' '+fmt(v),dot);
    }
  }

  panel.append(svg);

  // Exact endpoint table also serves as the colour legend.
  // Keeping labels outside the plotting area prevents overlap.
  const wrap=document.createElement('div');
  wrap.style.cssText='overflow-x:auto;margin-top:10px';

  const table=document.createElement('table');
  table.style.cssText='width:100%;font-size:14px;border-collapse:collapse;line-height:1.5;font-variant-numeric:tabular-nums';

  const head=table.createTHead().insertRow();
  for(const label of labels.slice(1)){
    const th=document.createElement('th');
    th.textContent=label;
    head.append(th);
  }

  const body=table.createTBody();

  for(const s of data){
    const row=body.insertRow();
    const name=row.insertCell();
    const swatch=document.createElement('span');
    swatch.textContent='━ ';
    swatch.style.color=s.color||palette[s.key]||palette.total;
    swatch.style.fontWeight='bold';
    name.append(swatch,document.createTextNode(s.label));

    for(const p of [s.points[0],s.points.at(-1)]){
      row.insertCell().textContent=
        currencies[currency]+' '+fmt(p[1]);
    }
  }

  for(const row of table.rows){
    for(const [i,cell] of Array.from(row.cells).entries()){
      cell.style.cssText='padding:8px 10px;border-bottom:1px solid #D4E2DF;text-align:'+(i?'right':'left')+';vertical-align:middle;color:#243B53';
      if(i)cell.style.whiteSpace='nowrap';
    }
  }
  wrap.append(table);
  panel.append(wrap);


/* V2.4 Endpoint Labels */
const endpointScale=scaleFor(
  data.flatMap(s=>s.points.map(p=>p[1])),
  currency
);

function endpointText(value){
  return new Intl.NumberFormat('en-US',{
    maximumFractionDigits:1
  }).format(value/endpointScale.divisor);
}

function spreadLabels(items,minY,maxY,gap){
  const sorted=items.slice().sort((a,b)=>a.y-b.y);

  for(let i=0;i<sorted.length;i++){
    sorted[i].labelY=Math.max(
      sorted[i].y,
      i===0?minY:sorted[i-1].labelY+gap
    );
  }

  for(let i=sorted.length-1;i>=0;i--){
    sorted[i].labelY=Math.min(
      sorted[i].labelY,
      i===sorted.length-1
        ?maxY
        :sorted[i+1].labelY-gap
    );
  }

  return sorted;
}

function drawEndpoints(first){
  const unique=new Map();

  for(const s of data){
    const point=first?s.points[0]:s.points.at(-1);
    const key=point.join(':');

    if(!unique.has(key)){
      unique.set(key,{
        point,
        y:y(point[1]),
        color:s.color||palette[s.key]||palette.total
      });
    }
  }

  const items=spreadLabels(
    [...unique.values()],top+10,bottom-5,17
  );

  for(const item of items){
    const px=x(item.point[0]);
    const py=item.y;
    const tx=first?px+12:px-12;
    const ty=item.labelY;

    node('line',{
      x1:px,y1:py,
      x2:tx,y2:ty,
      stroke:item.color,
      'stroke-width':1,
      opacity:0.7
    });

    node('text',{
      x:tx,
      y:ty+4,
      fill:item.color,
      'font-size':11,
      'font-weight':600,
      'text-anchor':first?'start':'end',
      stroke:'#ffffff',
      'stroke-width':3,
      'paint-order':'stroke',
      'stroke-linejoin':'round'
    },endpointText(item.point[1]));
  }
}

drawEndpoints(true);
if(end!==start)drawEndpoints(false);

/* V2.4 Interactive Values */
const inspector=document.createElement('div');
inspector.style.cssText=
  'margin:12px 0;padding:12px;border:1px solid #D4E2DF;'+
  'border-radius:10px;background:#F7F9F8';

const selected=document.createElement('strong');
const slider=document.createElement('input');
slider.type='range';
slider.min=0;
slider.max=Math.ceil(end-start);
slider.step=1;
slider.value=slider.max;
slider.disabled=end===start;
slider.style.cssText='width:100%;accent-color:#397D80';
slider.setAttribute('aria-label',labels[0]);

const details=document.createElement('div');
details.style.cssText='display:grid;gap:8px';

const cursor=node('line',{
  x1:x(end),x2:x(end),y1:top,y2:bottom,
  stroke:'#397D80','stroke-width':1.5,
  'stroke-dasharray':'4 4'
});

function inspect(year){
  selected.textContent=labels[0]+': '+Math.round(year);
  cursor.setAttribute('x1',x(year));
  cursor.setAttribute('x2',x(year));
  details.replaceChildren();

  for(const s of data){
    const point=s.points.reduce((best,p)=>
      Math.abs(p[0]-year)<Math.abs(best[0]-year)?p:best
    );

    const row=document.createElement('div');
    row.style.cssText=
      'display:flex;justify-content:space-between;'+
      'align-items:center;gap:12px;flex-wrap:wrap';

    const name=document.createElement('span');
    const dot=document.createElement('span');

    dot.style.cssText=
      'display:inline-block;width:10px;height:10px;'+
      'border-radius:50%;margin-right:8px;background:'+
      (s.color||palette[s.key]||palette.total);

    name.append(dot,document.createTextNode(s.label));

    const value=document.createElement('strong');
    value.textContent=(currencies[currency]||currency)+
      ' '+fmt(point[1]);

    row.append(name,value);
    details.append(row);
  }
}

slider.addEventListener('input',()=>{
  inspect(Math.min(end,start+Number(slider.value)));
});

inspector.append(selected,slider,details);
panel.append(inspector);
inspect(end);

container.replaceChildren(panel);
  return panel;
}

const api={
  palette,currencies,calendarYear,
  scaleFor,niceStep,bounds,normalise,render
};

if(typeof module!=='undefined')module.exports=api;
else root.RetireFinancialChart=api;

})(globalThis);


/* V2.4 Individual Asset Drawdown */
(function(root){
  root.RetireIndividualAssetChart=function(anchor,rows,options){
    const FC=root.RetireFinancialChart;
    if(!FC||!rows.length)return;

    const labels={
      en:['Individual asset drawdown','Total liquid assets','Cash and bank','Unit trusts','Stocks','Other liquid assets'],
      ms:['Pengeluaran aset individu','Jumlah aset cair','Tunai dan bank','Unit amanah','Saham','Aset cair lain'],
      'zh-Hans':['各类资产提取','流动资产总额','现金及银行存款','单位信托','股票','其他流动资产'],
      'zh-Hant':['各類資產提取','流動資產總額','現金及銀行存款','基金','股票','其他流動資產'],
      id:['Penarikan aset individual','Total aset likuid','Kas dan bank','Reksa dana','Saham','Aset likuid lainnya'],
      th:['การถอนสินทรัพย์แต่ละประเภท','สินทรัพย์สภาพคล่องรวม','เงินสดและเงินฝาก','กองทุนรวม','หุ้น','สินทรัพย์อื่น'],
      fil:['Pag-withdraw ng bawat asset','Kabuuang liquid assets','Cash at bangko','Investment funds','Stocks','Iba pang liquid assets'],
      vi:['Rút từng loại tài sản','Tổng tài sản thanh khoản','Tiền mặt và ngân hàng','Quỹ đầu tư','Cổ phiếu','Tài sản khác'],
      ko:['개별 자산 인출','총 유동자산','현금 및 예금','투자 펀드','주식','기타 유동자산'],
      ja:['資産別取り崩し','流動資産合計','現金・預貯金','投資信託','株式','その他の流動資産']
    };

    const lang=options.lang||document.documentElement.lang||'en';
    const c=labels[lang]||labels.en;
    const keys=['bank','unitTrust','shares','otherLiquid'];

    const series=[
      {
        key:'total',
        label:c[1],
        points:rows.map(r=>[r.year,r.total])
      },
      ...keys.map((key,i)=>({
        key,
        label:c[i+2],
        points:rows.map(r=>[r.year,r.balances[key]])
      }))
    ];

    // Prevent duplicate charts during recalculation.
    let panel=anchor.previousElementSibling;
    if(!panel?.matches('[data-v24-individual-assets]')){
      panel=document.createElement('div');
      panel.dataset.v24IndividualAssets='';
      anchor.before(panel);
    }

    FC.render(panel,series,{
      currency:options.currency,
      baseYear:options.baseYear,
      title:c[0],lang
    });
  };
})(globalThis);


/* V2.4 B28 Proportional Drawdown */
(function(root){
  const keys=['bank','unitTrust','shares','otherLiquid'];

  function allocate(rows,opening){
    const amounts=keys.map(k=>Number(opening[k]??0));
    if(amounts.some(n=>!Number.isFinite(n)||n<0))
      throw Error('Invalid opening assets');

    const initial=amounts.reduce((a,b)=>a+b,0);

    return rows.map(r=>{
      const total=Number(r.balance);
      const locked=Number(r.locked??0);
      const accessible=Number(r.accessible??total-locked);

      if([total,locked,accessible].some(
        n=>!Number.isFinite(n)||n<0))
        throw Error('Invalid retirement balance');

      if(Math.abs(total-locked-accessible)>
        Math.max(0.000001,total*1e-9))
        throw Error('Balance reconciliation failed');

      const personal=Math.min(accessible,initial);
      const balances=Object.fromEntries(keys.map(
        (k,i)=>[k,initial?personal*amounts[i]/initial:0]
      ));

      return {
        year:r.year??r.month/12,
        total,locked,balances,
        pooled:Math.max(0,accessible-personal)
      };
    });
  }

  root.RetireProportionalAllocation=allocate;

  root.RetireProportionalChart=function(anchor,rows,opening,o){
    const data=allocate(rows,opening);
    const copy={
      en:['Illustrative individual asset drawdown',
        'Total wealth','Cash and deposits','Unit trusts',
        'Stocks','Other liquid assets','Restricted funds',
        'Additional pooled funds',
        'Illustrative allocation using opening asset proportions. Additional pooled funds may include released statutory funds and growth. Actual withdrawals are not tracked by asset.'],
      'zh-Hant':['個別資產提領示意',
        '總資產','現金及存款','基金','股票',
        '其他流動資產','受限制資金','額外合併資金',
        '按退休初始資產比例作示意分配。額外合併資金可能包括已解鎖退休金及增值，並非實際逐項提領紀錄。'],
      ko:['개별 자산 인출 예시',
        '총자산','현금 및 예금','펀드','주식',
        '기타 유동자산','인출 제한 자금','추가 통합 자금',
        '은퇴 시 자산 비율을 이용한 예시입니다. 추가 통합 자금에는 인출 가능해진 퇴직금과 수익이 포함될 수 있습니다. 실제 자산별 인출 내역은 아닙니다.'],
      vi:['Minh họa sử dụng từng tài sản',
        'Tổng tài sản','Tiền mặt và tiền gửi',
        'Quỹ đầu tư','Cổ phiếu','Tài sản thanh khoản khác',
        'Tài sản bị hạn chế','Nguồn vốn gộp bổ sung',
        'Phân bổ minh họa theo tỷ trọng tài sản ban đầu. Nguồn vốn bổ sung có thể gồm tiền hưu trí được giải ngân và tăng trưởng. Không phải lịch sử rút tiền thực tế.']
    };

    const c=copy[o.lang==='tl'?'fil':o.lang]||copy.en;
    let panel=anchor.previousElementSibling;

    if(!panel?.matches('[data-v24-proportional]')){
      panel=document.createElement('div');
      panel.dataset.v24Proportional='';
      anchor.before(panel);
    }

    root.RetireFinancialChart.render(panel,[
      {key:'total',label:c[1],
       points:data.map(r=>[r.year,r.total])},
      ...keys.map((k,i)=>({
        key:k,label:c[i+2],
        points:data.map(r=>[r.year,r.balances[k]])
      })),
      {key:'restricted',label:c[6],color:'#dc2626',
       points:data.map(r=>[r.year,r.locked])},
      {key:'pooled',label:c[7],color:'#ca8a04',
       points:data.map(r=>[r.year,r.pooled])}
    ],{currency:o.currency,baseYear:o.baseYear,
       title:c[0],lang:o.lang});

    const note=document.createElement('p');
    note.textContent=c[8];
    note.style.fontSize='0.85rem';
    panel.append(note);
  };
})(globalThis);
