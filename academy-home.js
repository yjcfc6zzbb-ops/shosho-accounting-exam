(()=>{'use strict';
const $=id=>document.getElementById(id);
const subjects=[
 ['accounting','🧾','Comptabilité','المحاسبة'],['french','🇫🇷','Français','الفرنسية'],['english','🇬🇧','English','الإنجليزية'],['law','⚖️','Droit','القانون'],['economics','📈','Économie','الاقتصاد'],['organization','🏢','Organisation','التنظيم'],['math','📐','Mathématiques','الرياضيات'],['excel','📊','Excel Academy','إكسل']
];
function safe(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function getState(){try{return JSON.parse(localStorage.getItem('shosho_suite_v1')||'{}')}catch(e){return {}}}
function stats(){const s=getState(),tasks=Array.isArray(s.tasks)?s.tasks:[],done=tasks.filter(t=>t.done).length;$('statXp').textContent=Number(s.xp||0).toLocaleString('en')+' XP';$('statSessions').textContent=(Array.isArray(s.history)?s.history:[]).length;$('statStreak').textContent=Number(s.streak||0)+' يوم';$('statDone').textContent=(tasks.length?Math.round(done/tasks.length*100):0)+'%'}
function renderSubjects(){const root=$('subjectCards');root.innerHTML=subjects.map(s=>'<button class="subject" data-subject="'+s[0]+'"><span class="si">'+s[1]+'</span><b>'+s[2]+'</b><small>'+s[3]+'</small></button>').join('')}
function renderTasks(){const root=$('homeTasks'),s=getState(),tasks=(Array.isArray(s.tasks)?s.tasks:[]).filter(t=>!t.date||t.date===new Date().toISOString().slice(0,10)).slice(0,4);if(!tasks.length){root.innerHTML='<div class="task-empty">ما في مهام لليوم لسه 🌷<br>أضيفي أول مهمة من جدول الدراسة</div>';return}root.innerHTML=tasks.map((t,i)=>'<label class="task '+(t.done?'done':'')+'"><input type="checkbox" data-task="'+i+'" '+(t.done?'checked':'')+'><span>'+safe(t.text)+'</span></label>').join('')}
function openTools(page){$('homePage').style.display='none';$('dashboardCurriculum').classList.remove('active');$('dashboardTools').classList.add('active');window.ShoshoSuite?.open?.(page);window.scrollTo({top:0,behavior:'smooth'})}
function openMaterials(key){$('homePage').style.display='none';$('dashboardTools').classList.remove('active');$('dashboardCurriculum').classList.add('active');if(key)window.ShoshoCurriculum?.open?.(key);window.scrollTo({top:0,behavior:'smooth'})}
function go(page){document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page==='home'){ $('homePage').style.display='block';$('dashboardCurriculum').classList.remove('active');$('dashboardTools').classList.remove('active');window.scrollTo({top:0,behavior:'smooth'});return}
if(page==='materials'){openMaterials();return}if(page==='exam'){location.href='/exam.html';return}
const map={tutor:'tutor',library:'library',review:'achievements',tools:'mindmap',planner:'planner',achievements:'achievements',guide:'dashboard',settings:'studio'};
if(page==='guide'){openTools('dashboard');setTimeout(()=>window.ShoshoCurriculum?.showGuide?.(),80);return}openTools(map[page]||'dashboard')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b){e.preventDefault();go(b.dataset.page);return}const s=e.target.closest('[data-subject]');if(s){openMaterials(s.dataset.subject)}});
$('academySearch')?.addEventListener('keydown',e=>{if(e.key==='Enter'){openMaterials();const q=document.querySelector('#ch-search');if(q){q.value=e.target.value;q.dispatchEvent(new Event('input',{bubbles:true}))}}});
document.addEventListener('change',e=>{const i=e.target.closest('[data-task]');if(!i)return;const s=getState(),tasks=s.tasks||[];const today=tasks.filter(t=>!t.date||t.date===new Date().toISOString().slice(0,10));const t=today[Number(i.dataset.task)];if(!t)return;t.done=i.checked;localStorage.setItem('shosho_suite_v1',JSON.stringify(s));renderTasks();stats()});
document.addEventListener('DOMContentLoaded',()=>{renderSubjects();renderTasks();stats()});if(document.readyState!=='loading'){renderSubjects();renderTasks();stats()}
window.addEventListener('focus',()=>{renderTasks();stats()});
})();