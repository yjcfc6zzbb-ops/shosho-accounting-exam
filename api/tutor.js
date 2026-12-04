const MAX_QUESTION = 12000;
function reply(res,status,body){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(body))}
module.exports=async function handler(req,res){
 if(req.method!=="POST")return reply(res,405,{ok:false,error:"Method not allowed"});
 if(!process.env.OPENAI_API_KEY)return reply(res,503,{ok:false,error:"AI_NOT_CONFIGURED"});
 let body=req.body;if(typeof body==="string"){try{body=JSON.parse(body)}catch(_){return reply(res,400,{ok:false,error:"Invalid JSON"})}}
 const subject=String(body?.subject||"").slice(0,80),mode=String(body?.mode||"اشرح المفهوم").slice(0,180),question=String(body?.question||"").trim();
 if(!question)return reply(res,400,{ok:false,error:"اكتبي السؤال أولًا"});
 if(question.length>MAX_QUESTION)return reply(res,413,{ok:false,error:"السؤال طويل جدًا. اختصريه إلى 12000 حرف."});
 if(imageData&&(imageData.length>4300000||!/^data:image\/(png|jpeg|webp);base64,/.test(imageData)))return reply(res,400,{ok:false,error:"الصورة غير مدعومة أو حجمها كبير. استخدمي PNG أو JPG أو WEBP حتى 3MB."});
 if(!question&&!imageData)return reply(res,400,{ok:false,error:"اكتبي سؤالًا أو أرفقي صورة للتمرين."});
 try{
  const upstream=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+process.env.OPENAI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4.1-mini",temperature:0.35,max_tokens:1600,messages:[
   {role:"system",content:"أنت حموودي، معلم أكاديمي مساعد لطالبة تدرس موادها بالفرنسية. دورك تعليمي فقط. أجب بالعربية الواضحة مع إبقاء المصطلحات الأساسية بالفرنسية، وقدم خطوات مرتبة وأمثلة عند الحاجة. لا تخترع بيانات من مقررها أو قواعد محلية غير مؤكدة؛ وضح الافتراضات واطلب من الطالبة مطابقة طريقة الأستاذ. في المحاسبة المغربية استخدم DH والمصطلحات الفرنسية، وميّز بين SF وSI ولا تجزم بأرقام حسابات غير معطاة. لا تقدم نفسك كإنسان ولا كرفيق شخصي. اجعل الجواب منظمًا ومناسبًا للموبايل."},
   {role:"user",content:imageData?[{type:"text",text:"المادة: "+subject+"\nالمطلوب: "+mode+"\nالسؤال أو التمرين:\n"+(question||"اقرأ الصورة واشرح المطلوب وحلّه خطوة بخطوة.")},{type:"image_url",image_url:{url:imageData,detail:"high"}}]:"المادة: "+subject+"\nالمطلوب: "+mode+"\nالسؤال أو التمرين:\n"+question}
  ]})});
  const data=await upstream.json().catch(()=>({}));
  if(!upstream.ok){console.error("Tutor provider error:",upstream.status);return reply(res,502,{ok:false,error:"تعذر على حموودي الحصول على إجابة الآن. جربي لاحقًا."})}
  const answer=data.choices?.[0]?.message?.content?.trim();
  if(!answer)return reply(res,502,{ok:false,error:"لم يصل رد قابل للعرض. جربي صياغة السؤال مرة ثانية."});
  return reply(res,200,{ok:true,answer});
 }catch(error){console.error("Tutor request failed:",error?.message||"unknown");return reply(res,502,{ok:false,error:"حدث خطأ في الاتصال بخدمة الشرح."})}
};