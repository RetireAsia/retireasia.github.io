(function(root){'use strict';
const messages={"en":["* Required fields. Optional amounts may be left blank.","Enter a valid amount within the permitted range."],"ms":["* Ruangan wajib. Amaun pilihan boleh dibiarkan kosong.","Masukkan amaun yang sah dalam julat dibenarkan."],"zh-Hans":["* 必填项。选填金额可留空。","请输入允许范围内的有效金额。"],"zh-Hant":["* 必填欄位。選填金額可留空。","請輸入允許範圍內的有效金額。"],"id":["* Kolom wajib. Nominal opsional boleh dikosongkan.","Masukkan nominal yang valid dalam rentang yang diizinkan."],"th":["* ช่องที่จำเป็นต้องกรอก จำนวนเงินที่ไม่บังคับสามารถเว้นว่างได้","กรอกจำนวนเงินที่ถูกต้องในช่วงที่กำหนด"],"fil":["* Mga kailangang sagutan. Maaaring iwang blangko ang opsyonal na halaga.","Maglagay ng wastong halaga sa pinapayagang saklaw."],"vi":["* Trường bắt buộc. Có thể để trống số tiền tùy chọn.","Nhập số tiền hợp lệ trong phạm vi cho phép."],"ko":["* 필수 입력 항목. 선택 금액은 비워 둘 수 있습니다.","허용 범위 내의 유효한 금액을 입력하세요."],"ja":["* 必須項目。任意の金額は空欄にできます。","許容範囲内の有効な金額を入力してください。"]};
/* V2.4 Input Guidance */
const fieldGuides={"en": ["Required fields — please complete.", "Optional fields — leave blank if not applicable."], "ms": ["Ruangan wajib — sila lengkapkan.", "Ruangan pilihan — biarkan kosong jika tidak berkenaan."], "zh-Hans": ["必填项目，请填写。", "选填项目，如不适用可留空。"], "zh-Hant": ["必填欄位，請填寫。", "選填欄位，如不適用可留空。"], "id": ["Kolom wajib — harap diisi.", "Kolom opsional — kosongkan jika tidak berlaku."], "th": ["ช่องบังคับ — โปรดกรอกข้อมูล", "ช่องไม่บังคับ — เว้นว่างได้หากไม่เกี่ยวข้อง"], "fil": ["Mga kailangang sagutan — pakikumpleto.", "Mga opsyonal na field — iwang blangko kung hindi naaangkop."], "vi": ["Trường bắt buộc — vui lòng điền.", "Trường tùy chọn — để trống nếu không áp dụng."], "ko": ["필수 항목 — 입력해 주세요.", "선택 항목 — 해당하지 않으면 비워 두세요."], "ja": ["必須項目 — 入力してください。", "任意項目 — 該当しない場合は空欄にしてください。"]};
function copy(){const lang=typeof document==='undefined'?'en':document.documentElement.lang;return messages[lang]||messages[lang?.split('-')[0]]||messages.en;}
function parse(s){s=String(s).trim();if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?$/.test(s))return NaN;return Number(s.replace(/,/g,''));}
function format(s){s=String(s).replace(/,/g,'');if(!/^\d+(?:\.\d*)?$/.test(s))return s;const [a,b]=s.split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b===undefined?'':'.'+b);}
function read(e){if(e.dataset.optionalMoney==='1'&&e.value.trim()==='')return 0;if(e.dataset.grouped!=='1')return e.valueAsNumber;const n=e.dataset.optionalMoney==='1'&&e.value.trim()===''?0:parse(e.value);return Number.isFinite(n)&&n>=Number(e.dataset.min)&&n<=Number(e.dataset.max)?n:NaN;}
function write(e,v){e.value=e.dataset.optionalMoney==='1'&&Number(v)===0?'':(e.dataset.grouped==='1'?format(v):v);if(e.dataset.grouped==='1')e.setCustomValidity(Number.isFinite(read(e))?'':copy()[1]);}
function attach(e){if(e.dataset.grouped==='1')return;const v=e.value;e.dataset.grouped='1';e.dataset.min=e.min||'0';e.dataset.max=e.max||String(Number.MAX_SAFE_INTEGER);e.type='text';e.inputMode='decimal';e.value=format(v);function update(){const n=read(e);e.setCustomValidity(Number.isFinite(n)||(!e.required&&e.value==='')?'':copy()[1]);}e.addEventListener('input',()=>{const old=e.value,pos=e.selectionStart??old.length,right=old.slice(pos).replace(/,/g,'').length;const raw=old.replace(/,/g,'');if(/^\d+(?:\.\d*)?$/.test(raw)){e.value=format(raw);let p=e.value.length,count=0;while(p>0&&count<right){p--;if(e.value[p]!==',')count++;}e.setSelectionRange(p,p);}update();});e.addEventListener('blur',update);update();}
function optional(e){e.required=false;e.dataset.optionalMoney='1';
if(/^0(?:\.0+)?$/.test(e.value.trim()))e.value='';
if(e.dataset.grouped==='1')e.setCustomValidity(Number.isFinite(read(e))?'':copy()[1]);}
function display(n){return Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
if(typeof document!=='undefined'){const style=document.createElement('style');style.textContent='input:required:not([type=checkbox]):not([type=radio]):not(:disabled):not([readonly]),select:required:not(:disabled){border:2px solid #d97706}label:has(>input:required:not([type=checkbox]):not([type=radio]):not(:disabled):not([readonly]))::before,label:has(>select:required:not(:disabled))::before{content:"* ";color:#b45309;font-weight:700}input:read-only:not([type=checkbox]):not([type=radio]){background:#f1f5f9}input:user-invalid,select:user-invalid{border-color:#dc2626!important}';document.head.append(style);const mount=()=>{const note=document.createElement('p');note.id='retire-input-guide';note.style.cssText='font-size:.85rem;color:#475569;margin:8px 0';const refresh=()=>{
const lang=document.documentElement.lang||'en';
const labels=fieldGuides[lang]||fieldGuides[lang.split('-')[0]]||fieldGuides.en;
note.replaceChildren();
labels.forEach((label,i)=>{
  const row=document.createElement('span');
  row.style.cssText='display:flex;align-items:center;gap:8px;margin:6px 0';
  const swatch=document.createElement('span');
  swatch.style.cssText='display:inline-block;width:20px;height:16px;flex-shrink:0;border-radius:4px;background:white;border:2px solid '+(i===0?'#B77932':'#D4E2DF');
  swatch.setAttribute('aria-hidden','true');
  row.append(swatch,document.createTextNode(label));
  note.append(row);
});
for(const el of document.querySelectorAll('[data-grouped="1"]'))if(el.validity.customError)el.setCustomValidity(copy()[1]);};
const target=document.querySelector('main')||document.body;

function placeGuide(){
  const first=[...target.querySelectorAll(
    'input:required:not([type=hidden]):not([type=checkbox]):not([type=radio]):not(:disabled),select:required:not(:disabled)'
  )].find(el=>!el.closest('[hidden]')&&el.getClientRects().length);
  if(!first)return;
  const label=first.closest('label')||first;
  const parent=label.parentElement;
  if(parent&&note.nextElementSibling!==label){
    parent.insertBefore(note,label);
  }
  note.style.gridColumn='1 / -1';
}
placeGuide();
document.addEventListener('change',placeGuide);
window.addEventListener('load',placeGuide,{once:true});
new MutationObserver(placeGuide).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['hidden']});
refresh();new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();}

/* V2.4 Export Controls */
if(typeof document!=='undefined'){
  const exportLabels={
    en:['Export Excel (.xlsx)','Export CSV (.csv)'],
    ms:['Eksport Excel (.xlsx)','Eksport CSV (.csv)'],
    'zh-Hans':['导出 Excel (.xlsx)','导出 CSV (.csv)'],
    'zh-Hant':['匯出 Excel (.xlsx)','匯出 CSV (.csv)'],
    id:['Ekspor Excel (.xlsx)','Ekspor CSV (.csv)'],
    th:['ส่งออก Excel (.xlsx)','ส่งออก CSV (.csv)'],
    fil:['I-export ang Excel (.xlsx)','I-export ang CSV (.csv)'],
    vi:['Xuất Excel (.xlsx)','Xuất CSV (.csv)'],
    ko:['Excel 내보내기 (.xlsx)','CSV 내보내기 (.csv)'],
    ja:['Excel出力 (.xlsx)','CSV出力 (.csv)']
  };

  const style=document.createElement('style');
  style.textContent=`
    .v24-export-group{
      display:flex!important;
      flex-wrap:wrap;
      align-items:stretch;
      gap:12px;
      margin:12px 0;
      width:100%;
      grid-column:1/-1;
    }
    button.v24-export:not(:disabled),
    a.v24-export{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      min-height:48px;
      padding:12px 18px;
      box-sizing:border-box;
      background:#E8F1EF!important;
      color:#285E61!important;
      border:1px solid #D4E2DF!important;
      border-radius:10px;
      font-size:15px;
      font-weight:600!important;
      text-align:center;
      text-decoration:none;
      box-shadow:none;
    }
    .v24-export-group>.v24-export{
      flex:1 1 180px;
      width:auto!important;
      margin:0!important;
    }
    .v24-export:focus-visible{
      outline:3px solid #397D80;
      outline-offset:3px;
    }
    @media(max-width:480px){
      .v24-export-group>.v24-export{
        flex-basis:100%;
      }
    }
  `;
  document.head.append(style);

  function classifyExport(el){
    const id=(el.id||'').toLowerCase();
    const text=el.textContent.trim().toLowerCase();

    if(/excel|xlsx/.test(id+' '+text))return 'excel';
    if(/csv/.test(id+' '+text))return 'csv';

    if(/^(export|sgexport|idexport|idsustainexport)$/.test(id))
      return 'csv';

    return '';
  }

  function standardiseExports(){
    const lang=document.documentElement.lang||'en';
    const labels=exportLabels[lang]||
      exportLabels[lang.split('-')[0]]||exportLabels.en;

    const controls=[...document.querySelectorAll('button,a')]
      .filter(el=>classifyExport(el));

    controls.forEach(el=>{
      const kind=classifyExport(el);
      el.classList.add('v24-export');
      el.dataset.v24Export=kind;

      const label=labels[kind==='excel'?0:1];
      if(el.textContent!==label)el.textContent=label;
    });

    // Group adjacent export controls only.
    // Do not combine exports belonging to different calculators.
    controls.filter(el=>el.dataset.v24Export==='excel')
      .forEach(excel=>{
        const parent=excel.parentElement;
        if(!parent||parent.classList.contains('v24-export-group'))
          return;

        const adjacent=[
          excel.previousElementSibling,
          excel.nextElementSibling
        ].find(el=>el&&el.dataset.v24Export==='csv');

        if(!adjacent)return;

        const group=document.createElement('div');
        group.className='v24-export-group';

        const first=excel.previousElementSibling===adjacent
          ?adjacent:excel;

        parent.insertBefore(group,first);
        group.append(excel,adjacent);
      });
  }

  function mountExports(){
    standardiseExports();
    document.addEventListener('change',standardiseExports);
    window.addEventListener('load',standardiseExports,{once:true});

    new MutationObserver(standardiseExports)
      .observe(document.documentElement,{
        attributes:true,
        attributeFilter:['lang']
      });
  }

  if(document.readyState==='loading')
    document.addEventListener('DOMContentLoaded',mountExports,{once:true});
  else mountExports();
}

const api={parse,format,read,write,attach,optional,display};if(typeof module!=='undefined')module.exports=api;else root.RetireNumbers=api;})(globalThis);
