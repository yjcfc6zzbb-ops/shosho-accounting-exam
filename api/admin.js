const REPO="yjcfc6zzbb-ops/shosho-accounting-exam";
const BRANCH="shosho-academy-dev-2026-12-04";
const PATH="content/academy-content.json";
const API="https://api.github.com/repos/"+REPO+"/contents/"+PATH;
function reply(res,status,body){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(body))}
function validPassword(value){const expected=process.env.SHOSHO_ADMIN_PASSWORD||"";if(!expected||!value)return false;const a=Buffer.from(String(value)),b=Buffer.from(expected);return a.length===b.length&&require("crypto").timingSafeEqual(a,b)}
async function readContent(){const r=await fetch(API+"?ref="+BRANCH,{headers:{Authorization:"Bearer "+process.env.GITHUB_TOKEN,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});if(r.status===404)return {data:{lessons:[],questions:[]},sha:null};if(!r.ok)throw new Error("GitHub read failed "+r.status);const j=await r.json();return {data:JSON.parse(Buffer.from(j.content.replace(/\s/g,""),"base64").toString("utf8")),sha:j.sha}}
module.exports=async function handler(req,res){
 if(!["GET","POST"].includes(req.method))return reply(res,405,{ok:false,error:"Method not allowed"});
 if(!process.env.GITHUB_TOKEN)return reply(res,503,{ok:false,error:"ADMIN_STORAGE_NOT_CONFIGURED"});
 if(req.method==="GET"){try{const x=await readContent();return reply(res,200,{ok:true,lessons:x.data.lessons||[],questions:x.data.questions||[]})}catch(e){console.error("Admin content read failed:",e.message);return reply(res,502,{ok:false,error:"تعذر تحميل المحتوى المنشور"})}}
 let body=req.body;if(typeof body==="string"){try{body=JSON.parse(body)}catch(_){return reply(res,400,{ok:false,error:"Invalid JSON"})}}
 if(!validPassword(body?.password))return reply(res,401,{ok:false,error:"كلمة مرور الإدارة غير صحيحة"});
 const action=String(body.action||"");
 try{
  const current=await readContent(),data=current.data||{lessons:[],questions:[]};data.lessons=Array.isArray(data.lessons)?data.lessons:[];data.questions=Array.isArray(data.questions)?data.questions:[];
  if(action==="list")return reply(res,200,{ok:true,lessons:data.lessons,questions:data.questions});
  if(action==="saveLesson"){
   const item=body.item||{},title=String(item.title||"").trim().slice(0,140),subject=String(item.subject||"").slice(0,80),content=String(item.body||"").trim().slice(0,16000);
   if(!title||!subject||!content)return reply(res,400,{ok:false,error:"العنوان والمادة والمحتوى مطلوبة"});
   const id=String(item.id||"");const record={id:id||require("crypto").randomUUID(),title,subject,body:content,updatedAt:new Date().toISOString()};
   const index=data.lessons.findIndex(x=>x.id===id);if(index>=0)data.lessons[index]=record;else data.lessons.unshift(record);
  }else if(action==="deleteLesson"){data.lessons=data.lessons.filter(x=>x.id!==String(body.id||""))}
  else if(action==="saveQuestion"){
   const q=body.item||{},subject=String(q.subject||"").slice(0,80),prompt=String(q.prompt||"").trim().slice(0,1000),options=Array.isArray(q.options)?q.options.slice(0,6).map(x=>String(x).slice(0,300)):[];
   const answer=Number(q.answer),explanation=String(q.explanation||"").slice(0,1500);
   if(!subject||!prompt||options.length<2||!Number.isInteger(answer)||answer<0||answer>=options.length)return reply(res,400,{ok:false,error:"تحققي من نص السؤال والخيارات والإجابة الصحيحة"});
   data.questions.unshift({id:require("crypto").randomUUID(),subject,prompt,options,answer,explanation,createdAt:new Date().toISOString()});
  }else if(action==="deleteQuestion"){data.questions=data.questions.filter(x=>x.id!==String(body.id||""))}
  else return reply(res,400,{ok:false,error:"Unsupported action"});
  if(Buffer.byteLength(JSON.stringify(data),"utf8")>900000)return reply(res,413,{ok:false,error:"حجم مكتبة المحتوى تجاوز الحد المسموح"});
  const payload={message:"Update SHOSHO ACADEMY managed content",branch:BRANCH,content:Buffer.from(JSON.stringify(data,null,2),"utf8").toString("base64")};if(current.sha)payload.sha=current.sha;
  const saved=await fetch(API,{method:"PUT",headers:{Authorization:"Bearer "+process.env.GITHUB_TOKEN,Accept:"application/vnd.github+json","Content-Type":"application/json","X-GitHub-Api-Version":"2022-11-28"},body:JSON.stringify(payload)});
  if(!saved.ok){
   let detail={};try{detail=await saved.json()}catch(_){}
   const reason=String(detail.message||"").slice(0,220);
   console.error("Admin content write failed:",saved.status,reason);
   const hint=saved.status===401||saved.status===403?"تحققي من صلاحية Contents: Read and write للتوكن ومن اختياره للمستودع الصحيح.":saved.status===404?"التوكن لا يرى المستودع أو الفرع المحدد.":saved.status===409||saved.status===422?"قد تكون هناك حماية على الفرع أو تعارض في نسخة الملف.": "راجعي إعدادات GITHUB_TOKEN وصلاحيات المستودع.";
   return reply(res,502,{ok:false,error:"فشل GitHub في حفظ التعديل (HTTP "+saved.status+"). "+hint});
  }
  return reply(res,200,{ok:true,lessons:data.lessons,questions:data.questions});
 }catch(e){console.error("Admin API failed:",e.message);return reply(res,502,{ok:false,error:"حدث خطأ أثناء إدارة المحتوى"})}
};