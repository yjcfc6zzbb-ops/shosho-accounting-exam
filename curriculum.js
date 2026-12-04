(()=>{'use strict';
const subjects=[
{key:'accounting',icon:'🧾',name:'Comptabilité',ar:'المحاسبة',topics:['La régulation des stocks','Les amortissements','Les provisions','La régulation des comptes des charges et produits','Cas de synthèse',"L’analyse de bilan","L’analyse de l’exploitation"]},
{key:'french',icon:'🇫🇷',name:'Français',ar:'اللغة الفرنسية',topics:['Candide — Voltaire (الرواية كاملة)','Production écrite — التعبير الكتابي']},
{key:'english',icon:'🇬🇧',name:'English',ar:'اللغة الإنجليزية',topics:['Grammar: Present Simple, Present Continuous, Past Simple','Past Continuous & Present Perfect','Future, Modal Verbs & Passive Voice','Conditionals, Comparatives & Articles','Vocabulary, Reading, Writing & Translation'],note:'منهج عام مبدئي إلى أن تصل قائمة الدروس الرسمية'},
{key:'law',icon:'⚖️',name:'Droit',ar:'القانون',topics:['Introduction au droit','Droit des contrats',"Droit de l’entreprise"]},
{key:'economics',icon:'📈',name:'L’économie générale',ar:'الاقتصاد العام',topics:['Le marché','La monnaie','Les agrégats','Les échanges internationaux','La croissance et le développement']},
{key:'organization',icon:'🏢',name:'L’organisation',ar:'المقاولات',topics:['Stratégie: notion, planification, options','Croissance et concentration','GRH: enjeux et relations humaines','Communication, recrutement et formation','Carrières, plan social et rémunération']},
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
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function install(){
 const home=$('home');if(!home||$('curriculumHub'))return;
 const hub=document.createElement('section');hub.id='curriculumHub';
 hub.innerHTML='<div class="ch-kicker">SHOSHO ACADEMY · YOUR WORLD · YOUR FUTURE</div><h2>مساحتك للتعلم والتطور ✨</h2><p>كل موادك ومهاراتك في مكان واحد. اختاري المادة وكملي من آخر درس وصلتي له.</p><div class="ch-grid">'+subjects.map(s=>'<button class="ch-card" data-subject="'+s.key+'"><span class="ch-icon">'+s.icon+'</span><b>'+s.name+'</b><small>'+s.ar+' · '+s.topics.length+' محاور</small></button>').join('')+'<button class="ch-card" data-subject="excel"><span class="ch-icon">📊</span><b>EXCEL ACADEMY</b><small>تعلمي Excel بالتدريج والتطبيق العملي</small></button></div>';
 const view=document.createElement('section');view.id='curriculumView';view.hidden=true;
 home.insertBefore(hub,home.children[1]||null);home.parentNode.insertBefore(view,home.nextSibling);
 hub.addEventListener('click',e=>{const b=e.target.closest('[data-subject]');if(b)open(b.dataset.subject)});
}
function shell(title,sub,body){return '<button class="ch-back" data-ch-back>← رجوع للمواد</button><div class="ch-kicker" style="margin-top:18px">SHOSHO ACADEMY</div><h2 style="font:500 27px Georgia,serif;margin:9px 0">'+title+'</h2><p class="ch-muted">'+sub+'</p>'+body}
function open(key){
 const view=$('curriculumView'),hub=$('curriculumHub');if(!view||!hub)return;
 if(key==='excel'){view.innerHTML=shell('EXCEL ACADEMY','تعلمي Excel من الصفر حتى تنجزي جداولك بثقة',excelMarkup());}
 else {const s=subjects.find(x=>x.key===key);if(!s)return;view.innerHTML=shell(s.icon+' '+s.name,s.ar+(s.note?' · '+s.note:''),'<div>'+s.topics.map((t,i)=>'<article class="ch-lesson"><h3>'+String(i+1).padStart(2,'0')+' · '+esc(t)+'</h3><p class="ch-muted">سيُضاف الشرح والملخص والتدريبات والاختبار لهذا المحور ضمن خطة بناء المادة.</p></article>').join('')+'</div>')}
 hub.hidden=true;view.hidden=false;view.scrollIntoView({behavior:'smooth',block:'start'});
 view.querySelector('[data-ch-back]').onclick=()=>{view.hidden=true;hub.hidden=false;hub.scrollIntoView({behavior:'smooth',block:'start'})};
 if(key==='excel')bindExcel();
}
function excelMarkup(){
 return '<div class="ch-lesson"><h3>مسار التعلم</h3>'+excelLessons.map((x,i)=>'<label class="ch-lesson" style="display:block"><input type="checkbox" data-xl-done="'+i+'" style="accent-color:#e8c982;margin-right:8px"> <b>'+(i+1)+'. '+x[0]+'</b><span class="ch-ar">'+x[1]+'</span></label>').join('')+'<p class="ch-muted">تُحفظ علامة إنجاز الدروس على هذا الجهاز.</p></div><div class="ch-lesson"><h3>مختبر Excel · جدول المصاريف</h3><p class="ch-muted">عدلي الأرقام في العمود B ثم جربي كتابة دالة Excel. مثال: =SUM(B2:B4)</p><div style="overflow:auto"><table class="ch-sheet"><thead><tr><th>Cell</th><th>A · المصروف</th><th>B · المبلغ (DH)</th></tr></thead><tbody>'+[['Bureau','1200'],['Transport','350'],['Internet','250'],['Fournitures','180']].map((r,i)=>'<tr><td>'+(i+2)+'</td><td>'+r[0]+'</td><td><input type="number" data-xl-value="'+i+'" value="'+r[1]+'"></td></tr>').join('')+'</tbody></table></div><label class="ch-field">اكتبي المعادلة <input id="xl-formula" value="=SUM(B2:B5)" autocomplete="off" autocapitalize="off"></label><div class="ch-actions"><button class="ch-btn" id="xl-run">احسبي المعادلة</button><button class="ch-btn alt" id="xl-reset">إعادة المثال</button></div><div id="xl-result" class="ch-result" aria-live="polite">النتيجة ستظهر هنا</div></div><div class="ch-lesson"><h3>تحدي سريع</h3><p class="ch-muted">احسبي مجموع المصاريف الأربعة باستخدام SUM ثم جربي AVERAGE لحساب متوسط المصاريف.</p><p class="ch-muted">الدوال المدعومة في هذا المختبر الأول: SUM وAVERAGE وMIN وMAX وCOUNT. سنوسع المختبر بدوال IF وSUMIF وCOUNTIF في المرحلة التالية.</p></div>';
}
function bindExcel(){
 const doneKey='shosho_excel_lessons_v1';let done={};try{done=JSON.parse(localStorage.getItem(doneKey)||'{}')}catch(e){}
 document.querySelectorAll('[data-xl-done]').forEach(c=>{c.checked=!!done[c.dataset.xlDone];c.onchange=()=>{done[c.dataset.xlDone]=c.checked;localStorage.setItem(doneKey,JSON.stringify(done))}});
 const vals=()=>Array.from(document.querySelectorAll('[data-xl-value]')).map(x=>Number(x.value||0));
 $('xl-run').onclick=()=>{const formula=$('xl-formula').value.trim().toUpperCase().replace(/\s/g,'');const m=formula.match(/^=(SUM|AVERAGE|MIN|MAX|COUNT)\(B(\d+):B(\d+)\)$/);if(!m){$('xl-result').textContent='صيغة غير مدعومة بعد. جربي مثل =SUM(B2:B5) أو =AVERAGE(B2:B5)';return}const numbers=vals(),start=Number(m[2])-2,end=Number(m[3])-2;if(start<0||end>=numbers.length||end<start){$('xl-result').textContent='نطاق الخلايا غير صحيح في هذا الجدول';return}const a=numbers.slice(start,end+1);let result=0;switch(m[1]){case'SUM':result=a.reduce((x,y)=>x+y,0);break;case'AVERAGE':result=a.reduce((x,y)=>x+y,0)/a.length;break;case'MIN':result=Math.min(...a);break;case'MAX':result=Math.max(...a);break;case'COUNT':result=a.length;break}$('xl-result').textContent='نتيجة '+m[1]+' = '+result.toLocaleString('fr-FR',{maximumFractionDigits:2})+' DH';};
 $('xl-reset').onclick=()=>{[1200,350,250,180].forEach((v,i)=>document.querySelector('[data-xl-value="'+i+'"]').value=v);$('xl-formula').value='=SUM(B2:B5)';$('xl-result').textContent='تمت إعادة المثال'};
}
document.addEventListener('DOMContentLoaded',install);if(document.readyState!=='loading')install();
window.ShoshoCurriculum={open,subjects,excelLessons,version:'0.1.0'};
})();