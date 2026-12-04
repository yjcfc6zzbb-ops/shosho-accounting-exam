/* SHOSHO ACADEMY — curriculum, progress and SHOSHO GUIDE */
(()=>{'use strict';
const STORE='shosho_curriculum_progress_v2', GUIDE='shosho_guide_seen_v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subjects=[
{key:'accounting',icon:'🧾',name:'Comptabilité',ar:'المحاسبة',topics:['La régulation des stocks','Les amortissements','Les provisions','La régulation des comptes des charges et produits','Cas de synthèse','L’analyse de bilan','L’analyse de l’exploitation']},
{key:'french',icon:'🇫🇷',name:'Français',ar:'اللغة الفرنسية',topics:['Candide — Voltaire (الرواية كاملة)','Production écrite — التعبير الكتابي']},
{key:'english',icon:'🇬🇧',name:'English',ar:'اللغة الإنجليزية',topics:['Grammar: Present Simple, Present Continuous, Past Simple','Past Continuous & Present Perfect','Future, Modal Verbs & Passive Voice','Conditionals, Comparatives & Articles','Vocabulary, Reading, Writing & Translation'],note:'منهج عام مبدئي إلى أن تصل قائمة الدروس الرسمية'},
{key:'law',icon:'⚖️',name:'Droit',ar:'القانون',topics:['Introduction au droit','Droit des contrats','Droit de l’entreprise']},
{key:'economics',icon:'📈',name:'L’économie générale',ar:'الاقتصاد العام',topics:['Le marché','La monnaie','Les agrégats','Les échanges internationaux','La croissance et le développement']},
{key:'organization',icon:'🏢',name:'L’organisation',ar:'المقاولات',topics:['Notion de stratégie','Planification stratégique','Options stratégiques','Croissance','Concentration','Enjeux GRH','Relations humaines','Communication','Recrutement','Formation','Carrières','Plan social','Rémunération']},
{key:'math',icon:'📐',name:'Mathématiques',ar:'الرياضيات',topics:['Les suites','Les fonctions','Les probabilités','La statistique']}
];
const excelLessons=[
['Découvrir Excel','التعرف على واجهة Excel والخلايا والصفوف والأعمدة ودفاتر العمل'],
['Saisir et organiser les données','إدخال البيانات وتنسيق الخلايا والجداول وترتيبها وتصفيتها'],
['Les calculs de base','الجمع والطرح والضرب والقسمة وأولوية العمليات'],
['Les fonctions essentielles','SUM وAVERAGE وMIN وMAX وCOUNT'],
['Les fonctions conditionnelles','IF وCOUNTIF وSUMIF مع أمثلة عملية'],
['Les tableaux et graphiques','إنشاء الجداول والرسوم البيانية وقراءة النتائج'],
['Excel pour la comptabilité','حساب المصاريف والإيرادات والأرباح والمخزون'],
['Projet pratique','إنشاء جدول محاسبي متكامل وتقييمه']
];
const help={
'La régulation des stocks':'فهم المخزون الأولي SI والمخزون النهائي SF وكيفية حساب التغير وتسجيل قيود التسوية حسب نوع المخزون وطريقة الأستاذ.',
'Les amortissements':'تعلمي قيمة الدخول ومدة الاستخدام ومعدل الإهتلاك والقسط السنوي والمتراكم والقيمة الصافية VNA مع التمييز بين الثابت والمتناقص.',
'Les provisions':'التعرف على سبب تكوين المؤونة وكيفية تقديرها وتسجيلها ومراجعتها عند نهاية الفترة.',
'La régulation des comptes des charges et produits':'مراجعة المصاريف والإيرادات التي تخص الفترة وتصحيح الحسابات قبل إعداد القوائم.',
'Cas de synthèse':'ربط عدة محاور محاسبية في تمرين شامل من قراءة المعطيات إلى القيود والنتيجة.',
'L’analyse de bilan':'قراءة الميزانية وتحليل الأصول والخصوم والسيولة والتوازن المالي.',
'L’analyse de l’exploitation':'تحليل نشاط المؤسسة والإيرادات والمصاريف والنتائج ومؤشرات الأداء.',
'Candide — Voltaire (الرواية كاملة)':'قراءة الرواية كاملة وفهم تسلسل الأحداث والشخصيات والأفكار الساخرة والرسائل التي يناقشها فولتير.',
'Production écrite — التعبير الكتابي':'تنظيم المقدمة والعرض والخاتمة واستعمال الروابط والأمثلة ومراجعة اللغة قبل تسليم الموضوع.',
'Notion de stratégie':'فهم معنى الاستراتيجية وأهداف المؤسسة ومهمتها ومجال نشاطها.',
'Planification stratégique':'التعرف على التشخيص الاستراتيجي والخطة الاستراتيجية والخطط العملية والميزانيات.',
'Options stratégiques':'مقارنة التخصص والتنويع والتكامل والاستعانة بمصادر خارجية والتوسع الدولي.',
'Croissance':'دراسة النمو الداخلي والخارجي وأسبابه ومزاياه وحدوده.',
'Concentration':'تمييز التركيز الأفقي والعمودي والتكتلي وأهداف كل نوع.',
'Le marché':'فهم العرض والطلب والسعر وأنواع الأسواق والعوامل التي تؤثر فيها.',
'La monnaie':'التعرف على وظائف النقود وأشكالها ودورها في المبادلات والاقتصاد.',
'Les agrégats':'فهم المؤشرات والمجاميع الاقتصادية وكيف تُستخدم لوصف النشاط الاقتصادي.',
'Les échanges internationaux':'دراسة أسباب التجارة الدولية والصادرات والواردات والميزان التجاري.',
'La croissance et le développement':'التمييز بين النمو الاقتصادي والتنمية ومؤشراتهما والعوامل المؤثرة فيهما.',
'Les suites':'فهم المتتاليات العددية وطرق تعريفها وحساب حدودها ودراسة اتجاه تغيرها.',
'Les fonctions':'دراسة مجال التعريف والنهايات والتغيرات والتمثيل البياني حسب الدرس.',
'Les probabilités':'فهم التجارب العشوائية والأحداث وحساب الاحتمالات.',
'La statistique':'تنظيم البيانات وحساب التكرارات والمتوسط والوسيط ومقاييس التشتت.'
};
function read(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){return {}}}
let progress=read();
function save(){localStorage.setItem(STORE,JSON.stringify(progress))}
function completed(key){return Array.isArray(progress[key])?progress[key]:[]}
function allTopics(){return subjects.reduce((n,s)=>n+s.topics.length,0)+excelLessons.length}
function totalDone(){return subjects.reduce((n,s)=>n+completed(s.key).length,0)+completed('excel').length}
function install(){
 const home=$('home');if(!home||$('curriculumHub'))return;
 const hub=document.createElement('section');hub.id='curriculumHub';
 hub.innerHTML='<div class="ch-head"><div><div class="ch-kicker">SHOSHO ACADEMY · YOUR WORLD · YOUR FUTURE</div><h2>مساحتك للتعلم والتطور ✨</h2><p>كل موادك ومهاراتك في مكان واحد. اختاري المادة وكملي من آخر درس وصلتي له.</p></div><button class="ch-guide-open" type="button" data-guide>دليل الاستخدام ؟</button></div><div class="ch-overview"><div><strong id="ch-done">0</strong><span>محاور مكتملة</span></div><div><strong id="ch-total">0</strong><span>إجمالي المحاور</span></div><div class="ch-overview-progress"><div class="ch-progress"><i id="ch-progress-fill"></i></div><span id="ch-progress-label">0% من رحلتك</span></div></div><label class="ch-search-label">ابحثي عن مادة أو درس<input id="ch-search" type="search" placeholder="مثال: amortissement أو الاحتمالات" autocomplete="off"></label><div class="ch-grid" id="ch-subject-grid"></div><div class="ch-hint">💡 تقدري ترجعي لأي مادة بأي وقت، وإنجازاتك محفوظة على هذا الجهاز.</div>';
 const view=document.createElement('section');view.id='curriculumView';view.hidden=true;
 home.insertBefore(hub,home.children[1]||null);home.parentNode.insertBefore(view,home.nextSibling);
 if(!view.dataset.actionsBound){view.addEventListener('click',lessonAction);view.dataset.actionsBound='yes'}
 renderHub();
 hub.addEventListener('click',e=>{const b=e.target.closest('[data-subject]');if(b)open(b.dataset.subject);if(e.target.closest('[data-guide]'))showGuide()});
 $('ch-search').addEventListener('input',renderHub);
}
function renderHub(){
 const grid=$('ch-subject-grid');if(!grid)return;
 const q=($('ch-search')?.value||'').trim().toLocaleLowerCase();
 const cards=subjects.map(s=>({...s,done:completed(s.key).length,total:s.topics.length})).concat([{key:'excel',icon:'📊',name:'EXCEL ACADEMY',ar:'تعلمي Excel بالتطبيق العملي',done:completed('excel').length,total:excelLessons.length}]);
 const filtered=cards.filter(s=>(s.name+' '+s.ar+' '+(s.topics||excelLessons.map(x=>x[0])).join(' ')).toLocaleLowerCase().includes(q));
 grid.innerHTML=filtered.length?filtered.map(s=>'<button class="ch-card" data-subject="'+s.key+'"><span class="ch-card-top"><span class="ch-icon">'+s.icon+'</span><span class="ch-card-count">'+s.done+'/'+s.total+'</span></span><b>'+esc(s.name)+'</b><small>'+esc(s.ar)+'</small><span class="ch-card-progress"><i style="width:'+(s.total?Math.round(s.done/s.total*100):0)+'%"></i></span></button>').join(''):'<div class="ch-empty">ما لقينا نتيجة مطابقة. جربي كلمة ثانية.</div>';
 const done=totalDone(),total=allTopics();$('ch-done').textContent=done;$('ch-total').textContent=total;$('ch-progress-fill').style.width=Math.round(done/total*100)+'%';$('ch-progress-label').textContent=Math.round(done/total*100)+'% من رحلتك';
}
function shell(title,sub,body){return '<button class="ch-back" data-ch-back>← رجوع للمواد</button><div class="ch-kicker" style="margin-top:18px">SHOSHO ACADEMY</div><h2 class="ch-page-title">'+title+'</h2><p class="ch-muted">'+sub+'</p>'+body}
function open(key){
 const view=$('curriculumView'),hub=$('curriculumHub');if(!view||!hub)return;
 if(key==='excel'){view.innerHTML=shell('EXCEL ACADEMY','تعلمي Excel من الصفر حتى تنجزي جداولك بثقة',excelMarkup());}
 else {const s=subjects.find(x=>x.key===key);if(!s)return;const done=completed(key);view.innerHTML=shell(s.icon+' '+esc(s.name),esc(s.ar)+(s.note?' · '+esc(s.note):''),'<div class="ch-subject-summary"><b>'+done.length+' من '+s.topics.length+' محاور مكتملة</b><span>اختاري المحور لعرض هدفه ثم علّميه كمكتمل بعد دراسته</span></div><div class="ch-lesson-list">'+s.topics.map((t,i)=>lessonCard(key,t,i,done.includes(i))).join('')+'</div>')}
 hub.hidden=true;view.hidden=false;view.scrollIntoView({behavior:'smooth',block:'start'});
 view.querySelector('[data-ch-back]').onclick=()=>{view.hidden=true;hub.hidden=false;renderHub();hub.scrollIntoView({behavior:'smooth',block:'start'})};
 if(key==='excel')bindExcel();
}
function lessonCard(key,title,i,isDone){
 const desc=help[title]||'هذا المحور جزء من المنهج. ابدئي بمراجعة تعريفاته الأساسية ثم الأمثلة التي أعطاها الأستاذ، وبعدها حلي تمرينًا بنفسك.';
 return '<article class="ch-lesson"><div class="ch-lesson-row"><span class="ch-number">'+String(i+1).padStart(2,'0')+'</span><div class="ch-lesson-main"><h3>'+esc(title)+'</h3><span class="ch-muted">'+(isDone?'مكتمل ✓':'ضمن خطة الدراسة')+'</span></div><button class="ch-expand" data-expand="'+i+'" aria-expanded="false">عرض الهدف</button></div><div class="ch-lesson-detail" id="ch-detail-'+i+'" hidden><p>'+esc(desc)+'</p><p class="ch-muted">طريقة المراجعة: افهمي الفكرة بالفرنسية، اكتبي معناها بكلماتك بالعربية، ثم طبقيها على مثال أو سؤال من الدرس.</p><button class="ch-complete '+(isDone?'is-done':'')+'" data-complete="'+i+'" data-key="'+key+'">'+(isDone?'إلغاء علامة الإنجاز':'علّمت هذا المحور كمكتمل ✓')+'</button></div></article>';
}
function lessonAction(e){
 const expand=e.target.closest('[data-expand]');if(expand){const d=$('ch-detail-'+expand.dataset.expand),openNow=d.hidden;d.hidden=!openNow;expand.textContent=openNow?'إخفاء الهدف':'عرض الهدف';expand.setAttribute('aria-expanded',String(openNow));}
 const done=e.target.closest('[data-complete]');if(done){const key=done.dataset.key,i=Number(done.dataset.complete),arr=completed(key);progress[key]=arr.includes(i)?arr.filter(x=>x!==i):arr.concat(i);save();open(key);renderHub();}
}
function excelMarkup(){
 return '<div class="ch-subject-summary"><b>مسار من 8 دروس</b><span>علّمي الدرس بعد إتقانه. التقدم محفوظ على هذا الجهاز.</span></div><div class="ch-lesson-list">'+excelLessons.map((x,i)=>'<article class="ch-lesson ch-excel-lesson"><label><input type="checkbox" data-xl-done="'+i+'"><span><b>'+(i+1)+'. '+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span></label></article>').join('')+'</div><div class="ch-lesson"><h3>مختبر Excel · جدول المصاريف</h3><p class="ch-muted">عدلي الأرقام في العمود B ثم جربي كتابة دالة Excel. مثال: =SUM(B2:B5)</p><div style="overflow:auto"><table class="ch-sheet"><thead><tr><th>Cell</th><th>A · المصروف</th><th>B · المبلغ (DH)</th></tr></thead><tbody>'+[['Bureau','1200'],['Transport','350'],['Internet','250'],['Fournitures','180']].map((r,i)=>'<tr><td>'+(i+2)+'</td><td>'+r[0]+'</td><td><input type="number" data-xl-value="'+i+'" value="'+r[1]+'"></td></tr>').join('')+'</tbody></table></div><label class="ch-field">اكتبي المعادلة <input id="xl-formula" value="=SUM(B2:B5)" autocomplete="off" autocapitalize="off"></label><div class="ch-actions"><button class="ch-btn" id="xl-run">احسبي المعادلة</button><button class="ch-btn alt" id="xl-reset">إعادة المثال</button></div><div id="xl-result" class="ch-result" aria-live="polite">النتيجة ستظهر هنا</div></div><div class="ch-hint">الدوال المدعومة حاليًا: SUM وAVERAGE وMIN وMAX وCOUNT. هذا مختبر تدريبي مبسط وليس نسخة كاملة من Excel.</div>';
}
function bindExcel(){
 let done=completed('excel');document.querySelectorAll('[data-xl-done]').forEach(c=>{c.checked=done.includes(Number(c.dataset.xlDone));c.onchange=()=>{const i=Number(c.dataset.xlDone),a=completed('excel');progress.excel=c.checked?(a.includes(i)?a:a.concat(i)):a.filter(x=>x!==i);save();renderHub()}});
 const vals=()=>Array.from(document.querySelectorAll('[data-xl-value]')).map(x=>Number(x.value||0));
 $('xl-run').onclick=()=>{const formula=$('xl-formula').value.trim().toUpperCase().replace(/\s/g,'');const m=formula.match(/^=(SUM|AVERAGE|MIN|MAX|COUNT)\(B(\d+):B(\d+)\)$/);if(!m){$('xl-result').textContent='صيغة غير مدعومة. جربي مثل =SUM(B2:B5) أو =AVERAGE(B2:B5)';return}const numbers=vals(),start=Number(m[2])-2,end=Number(m[3])-2;if(start<0||end>=numbers.length||end<start){$('xl-result').textContent='نطاق الخلايا غير صحيح في هذا الجدول';return}const a=numbers.slice(start,end+1);let result=0;switch(m[1]){case'SUM':result=a.reduce((x,y)=>x+y,0);break;case'AVERAGE':result=a.reduce((x,y)=>x+y,0)/a.length;break;case'MIN':result=Math.min(...a);break;case'MAX':result=Math.max(...a);break;case'COUNT':result=a.length;break}$('xl-result').textContent='نتيجة '+m[1]+' = '+result.toLocaleString('fr-FR',{maximumFractionDigits:2})+(m[1]==='COUNT'?' خلية':' DH')};
 $('xl-reset').onclick=()=>{[1200,350,250,180].forEach((v,i)=>document.querySelector('[data-xl-value="'+i+'"]').value=v);$('xl-formula').value='=SUM(B2:B5)';$('xl-result').textContent='تمت إعادة المثال'};
}
const guideSteps=[
['أهلًا شوشو 💜','هذا دليلك السريع للتعرف على SHOSHO ACADEMY. كل شيء مرتب حتى تدرسي بدون ما تتوهي.'],
['اختاري المادة','من الصفحة الرئيسية اختاري المادة التي تريدين مراجعتها، مثل المحاسبة أو الفرنسية أو الرياضيات.'],
['افتحي المحور','داخل المادة ستجدين المحاور مرتبة. اضغطي «عرض الهدف» لتعرفي ما الذي تركزين عليه أثناء الدراسة.'],
['تابعي تقدمك','بعد ما تخلصي محورًا، اضغطي «علّمت هذا المحور كمكتمل». الموقع يحسب تقدمك ويحفظه على هذا الجهاز.'],
['تعلمي Excel','قسم EXCEL ACADEMY فيه دروس تدريجية ومختبر بسيط لتجربة بعض المعادلات بنفسك.'],
['ارجعي للدليل وقت ما تحتاجي','زر «دليل الاستخدام ؟» يفتح هذا الشرح مرة ثانية. بالتوفيق يا شوشو!']
];
let guideIndex=0;
function showGuide(){
 if($('ch-guide-modal'))$('ch-guide-modal').remove();
 guideIndex=0;const modal=document.createElement('div');modal.id='ch-guide-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','دليل استخدام الموقع');
 modal.innerHTML='<div class="ch-guide-card"><div class="ch-guide-top"><span>SHOSHO GUIDE</span><button type="button" data-guide-close aria-label="إغلاق">✕</button></div><div class="ch-guide-mark">✦</div><div class="ch-guide-step" id="ch-guide-step"></div><div class="ch-guide-text" id="ch-guide-text"></div><div class="ch-guide-dots" id="ch-guide-dots"></div><div class="ch-guide-actions"><button type="button" class="ch-guide-next" id="ch-guide-next">التالي ←</button><button type="button" class="ch-guide-skip" data-guide-close>إغلاق الدليل</button></div></div>';
 document.body.appendChild(modal);const paint=()=>{$('ch-guide-step').textContent=guideSteps[guideIndex][0];$('ch-guide-text').textContent=guideSteps[guideIndex][1];$('ch-guide-dots').innerHTML=guideSteps.map((_,i)=>'<i class="'+(i===guideIndex?'active':'')+'"></i>').join('');$('ch-guide-next').textContent=guideIndex===guideSteps.length-1?'فهمت! ✓':'التالي ←'};
 paint();modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-guide-close]')){localStorage.setItem(GUIDE,'yes');modal.remove()}});$('ch-guide-next').onclick=()=>{if(guideIndex<guideSteps.length-1){guideIndex++;paint()}else{localStorage.setItem(GUIDE,'yes');modal.remove()}};
}
document.addEventListener('DOMContentLoaded',()=>{install();if(!localStorage.getItem(GUIDE))setTimeout(()=>{if($('curriculumHub'))showGuide()},700)});
if(document.readyState!=='loading')install();
window.ShoshoCurriculum={open,subjects,excelLessons,showGuide,version:'0.2.0'};
})();