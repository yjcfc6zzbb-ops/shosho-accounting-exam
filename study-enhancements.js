/* SHOSHO ACADEMY — optional study enhancements
 * PDF.js (Apache-2.0), Fuse.js (Apache-2.0), KaTeX (MIT),
 * Tesseract.js (Apache-2.0), GSAP (GSAP Standard License).
 * Third-party modules are lazy-loaded only when the feature is used.
 */
(()=>{'use strict';
const PDF_VERSION='5.4.624',TESS_VERSION='6.0.1',FUSE_VERSION='7.1.0',KATEX_VERSION='0.16.27',GSAP_VERSION='3.15.1';
const MAX_PDF_BYTES=6*1024*1024,MAX_PDF_PAGES=6,MAX_CONTEXT_CHARS=7800;
const $=id=>document.getElementById(id);
let pdfState={name:'',text:'',document:null},pdfModulePromise=null,fusePromise=null,katexPromise=null,tesseractPromise=null,gsapPromise=null;
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setStatus(message){const el=$('ss-pdf-status');if(el)el.textContent=message}
function addPdfControls(){
 const question=$('ss-ai-question'),page=question?.closest('.ss-page');
 if(!page||$('ss-pdf-tools'))return;
 const anchor=$('ss-ai-image-status')||question,tools=document.createElement('section');
 tools.id='ss-pdf-tools';tools.className='ss-enhancement-tools';
 tools.innerHTML='<label class="ss-upload ss-pdf-upload">إرفاق ملف PDF للشرح<input id="ss-ai-pdf" type="file" accept="application/pdf,.pdf"></label><div id="ss-pdf-status" class="ss-small" role="status">يمكن استخراج النص من PDF محليًا قبل إرساله إلى حموودي (حتى 6MB).</div><div class="ss-pdf-actions"><button type="button" class="ss-secondary" id="ss-pdf-ocr" disabled>قراءة الصفحات المصورة OCR</button><button type="button" class="ss-secondary" id="ss-pdf-clear" disabled>إزالة الملف</button></div><p class="ss-small">استخراج النص وOCR يتمان داخل المتصفح. لا يُرسل محتوى الملف إلى حموودي إلا عند الضغط على زر الإرسال.</p>';
 anchor.insertAdjacentElement('afterend',tools);
}
async function loadPdfJs(){
 if(!pdfModulePromise)pdfModulePromise=import('https://cdn.jsdelivr.net/npm/pdfjs-dist@'+PDF_VERSION+'/build/pdf.mjs').then(mod=>{mod.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@'+PDF_VERSION+'/build/pdf.worker.mjs';return mod});
 return pdfModulePromise;
}
async function extractPdf(file){
 if(!file||(file.type!=='application/pdf'&&!file.name.toLowerCase().endsWith('.pdf')))throw new Error('اختاري ملف PDF صحيح.');
 if(file.size>MAX_PDF_BYTES)throw new Error('حجم PDF أكبر من 6MB. اختاري نسخة أصغر.');
 setStatus('جاري فتح ملف PDF واستخراج النص محليًا…');
 const pdfjs=await loadPdfJs(),bytes=new Uint8Array(await file.arrayBuffer());
 const doc=await pdfjs.getDocument({data:bytes,isEvalSupported:false,enableXfa:false,disableAutoFetch:true,disableStream:true,disableRange:true}).promise;
 const pages=Math.min(doc.numPages,MAX_PDF_PAGES),parts=[];
 for(let n=1;n<=pages;n++){const page=await doc.getPage(n),content=await page.getTextContent();const line=content.items.map(item=>item.str||'').join(' ').replace(/[ \t]+/g,' ').trim();if(line)parts.push('صفحة '+n+': '+line)}
 pdfState={name:file.name,text:parts.join('\n').slice(0,MAX_CONTEXT_CHARS),document:doc};
 const ocr=$('ss-pdf-ocr'),clear=$('ss-pdf-clear');if(ocr)ocr.disabled=false;if(clear)clear.disabled=false;
 if(pdfState.text)setStatus((pdfState.text.length>=MAX_CONTEXT_CHARS?'تم استخراج جزء من ':'تم استخراج ')+pdfState.text.length+' حرف من '+file.name+' · '+pages+' صفحات كحد أقصى. سيُرسل النص مع سؤالك عند الضغط على حموودي.');
 else setStatus('لم نجد نصًا قابلًا للتحديد. يمكنك تجربة OCR للصفحات المصورة.');
}
async function loadTesseract(){
 if(!tesseractPromise)tesseractPromise=new Promise((resolve,reject)=>{
  if(window.Tesseract){resolve(window.Tesseract);return}
  const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@'+TESS_VERSION+'/dist/tesseract.min.js';script.async=true;
  script.onload=()=>window.Tesseract?resolve(window.Tesseract):reject(new Error('تعذر تحميل OCR'));
  script.onerror=()=>reject(new Error('تعذر تحميل مكتبة OCR. تحققي من الاتصال بالإنترنت.'));
  document.head.appendChild(script);
 });
 return tesseractPromise;
}
async function runOcr(){
 if(!pdfState.document){setStatus('أرفقي ملف PDF أولًا.');return}
 const button=$('ss-pdf-ocr');if(button)button.disabled=true;let worker;
 try{
  const Tesseract=await loadTesseract();
  worker=await Tesseract.createWorker('ara+fra+eng',1,{logger:info=>{if(info.status==='recognizing text')setStatus('OCR يعمل… '+Math.round((info.progress||0)*100)+'%')}});
  const pages=Math.min(pdfState.document.numPages,2),results=[];
  for(let n=1;n<=pages;n++){
   const page=await pdfState.document.getPage(n),base=page.getViewport({scale:1}),scale=Math.min(1.35,1800/Math.max(base.width,base.height)),viewport=page.getViewport({scale});
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
   await page.render({canvasContext:ctx,viewport}).promise;const result=await worker.recognize(canvas);if(result.data.text)results.push('صفحة '+n+': '+result.data.text);canvas.width=canvas.height=1;
  }
  const text=results.join('\n').slice(0,MAX_CONTEXT_CHARS);if(!text.trim())throw new Error('لم يتمكن OCR من قراءة النص. جربي صورة أوضح.');
  pdfState.text=text;setStatus('تم استخراج '+text.length+' حرفًا باستخدام OCR من أول صفحتين. سيُرسل النص فقط عند إرسال السؤال.');
 }catch(error){setStatus(error.message||'تعذر إتمام OCR.')}
 finally{if(worker)await worker.terminate().catch(()=>{});if(button)button.disabled=false}
}
document.addEventListener('change',async event=>{
 if(event.target?.id!=='ss-ai-pdf')return;const file=event.target.files?.[0];if(!file)return;
 const previous=pdfState.document;pdfState={name:'',text:'',document:null};if(previous)await previous.destroy().catch(()=>{});
 const button=$('ss-pdf-ocr'),clear=$('ss-pdf-clear');if(button)button.disabled=true;if(clear)clear.disabled=true;
 try{await extractPdf(file)}catch(error){setStatus(error.message||'تعذر قراءة ملف PDF.')}
});
document.addEventListener('click',event=>{
 if(event.target.closest('#ss-pdf-ocr')){runOcr();return}
 if(!event.target.closest('#ss-ai-send')||!pdfState.text)return;
 const field=$('ss-ai-question');if(!field)return;const original=field.value,addition='\n\n[محتوى ملف الدراسة: '+pdfState.name+']\n'+pdfState.text;
 if((original+addition).length>12000){setStatus('السؤال مع محتوى الملف طويل جدًا. اختصري السؤال أو أرفقي صفحات أقل.');event.stopImmediatePropagation();event.preventDefault();return}
 field.value=original+addition;setTimeout(()=>{if(field.isConnected)field.value=original},0);
},true);
async function loadFuse(){if(!fusePromise)fusePromise=import('https://cdn.jsdelivr.net/npm/fuse.js@'+FUSE_VERSION+'/dist/fuse.mjs').then(mod=>mod.default||mod.Fuse);return fusePromise}
document.addEventListener('input',async event=>{
 if(event.target?.id!=='ss-search')return;const query=event.target.value.trim();if(query.length<2)return;
 try{
  const Fuse=await loadFuse(),entries=[],curriculum=window.ShoshoCurriculum?.subjects||[];
  curriculum.forEach(subject=>(subject.topics||[]).forEach(topic=>entries.push({title:topic,sub:subject.name||subject.ar||''})));
  try{const stored=JSON.parse(localStorage.getItem('shosho_suite_v1')||'{}');(stored.customLessons||[]).forEach(lesson=>entries.push({title:lesson.title||'',sub:lesson.subject||'',body:lesson.body||''}))}catch(_){}
  if(!entries.length)return;const fuse=new Fuse(entries,{keys:['title','sub','body'],threshold:.38,ignoreLocation:true,minMatchCharLength:2});
  const results=fuse.search(query,{limit:40}).map(item=>item.item),target=$('ss-search-results');if(!target||$('ss-search')?.value.trim()!==query)return;
  target.innerHTML=results.map(item=>'<div class="ss-search-result"><b>'+escapeHTML(item.title)+'</b><small>'+escapeHTML(item.sub)+'</small></div>').join('')||'<p class="ss-small">ما لقينا نتائج قريبة. جربي كلمة ثانية.</p>';
 }catch(_){}
});
async function loadKatex(){
 if(!katexPromise)katexPromise=Promise.all([import('https://cdn.jsdelivr.net/npm/katex@'+KATEX_VERSION+'/dist/katex.mjs'),new Promise(resolve=>{if(document.querySelector('[data-katex-css]')){resolve();return}const link=document.createElement('link');link.rel='stylesheet';link.href='https://cdn.jsdelivr.net/npm/katex@'+KATEX_VERSION+'/dist/katex.min.css';link.dataset.katexCss='1';link.onload=resolve;link.onerror=resolve;document.head.appendChild(link)})]).then(([mod])=>mod.default||mod);
 return katexPromise;
}
function escapeText(s){return escapeHTML(s).replace(/\n/g,'<br>')}
async function renderMath(element){
 const source=element.textContent||'';if(!/\\\(|\\\[|\$\$|\$[^$\n]+\$/.test(source))return;
 try{const katex=await loadKatex(),pattern=/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$\n]+)\$/g;let html='',last=0,match;
  while((match=pattern.exec(source))){html+=escapeText(source.slice(last,match.index));const display=!!(match[1]||match[2]),formula=match[1]||match[2]||match[3]||match[4];html+=katex.renderToString(formula,{displayMode:display,throwOnError:false,strict:'ignore'});last=pattern.lastIndex}
  html+=escapeText(source.slice(last));element.innerHTML=html;
 }catch(_){}
}
async function loadGsap(){
 if(!gsapPromise)gsapPromise=new Promise(resolve=>{if(window.gsap){resolve(window.gsap);return}const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/gsap@'+GSAP_VERSION+'/dist/gsap.min.js';script.async=true;script.onload=()=>resolve(window.gsap||null);script.onerror=()=>resolve(null);document.head.appendChild(script)});
 return gsapPromise;
}
async function animateCards(){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;const cards=[...document.querySelectorAll('#shoshoSuite .ss-feature:not([data-enhanced-motion])')];if(!cards.length)return;
 cards.forEach(card=>card.dataset.enhancedMotion='1');const gsap=await loadGsap();if(gsap)gsap.from(cards,{opacity:0,y:10,duration:.35,stagger:.035,ease:'power2.out',clearProps:'all'});
}
const observer=new MutationObserver(()=>{addPdfControls();const answer=$('ss-ai-status')?.querySelector('.ss-ai-answer');if(answer&&!answer.dataset.mathChecked){answer.dataset.mathChecked='1';renderMath(answer)}animateCards()});
function start(){addPdfControls();observer.observe(document.body,{childList:true,subtree:true});animateCards()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
document.addEventListener('click',event=>{if(!event.target.closest('#ss-pdf-clear'))return;const previous=pdfState.document;pdfState={name:'',text:'',document:null};if(previous)previous.destroy().catch(()=>{});const input=$('ss-ai-pdf'),ocr=$('ss-pdf-ocr'),clear=$('ss-pdf-clear');if(input)input.value='';if(ocr)ocr.disabled=true;if(clear)clear.disabled=true;setStatus('تم فصل ملف PDF عن السؤال.');});
window.ShoshoStudyTools={getPdfText:()=>pdfState.text,clearPdf:()=>{const previous=pdfState.document;pdfState={name:'',text:'',document:null};if(previous)previous.destroy().catch(()=>{});setStatus('تم فصل ملف PDF عن السؤال.')}};
})();