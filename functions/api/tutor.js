import { json, readJson } from "../_shared/http.js";

const MAX_QUESTION = 12000;
const MAX_IMAGE_DATA = 4300000;

function parseImage(imageData) {
  if (!imageData) return null;
  if (typeof imageData !== "string" || imageData.length > MAX_IMAGE_DATA) {
    throw new Error("الصورة أكبر من الحد المسموح. استخدمي صورة حتى 3MB.");
  }
  const match = imageData.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw new Error("صيغة الصورة غير مدعومة. استخدمي PNG أو JPG أو WEBP.");
  return { mimeType: match[1], data: match[2] };
}

export async function onRequestPost({ request, env }) {
  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const body = parsed.value || {};
  const subject = String(body.subject || "").slice(0, 80);
  const mode = String(body.mode || "اشرح المفهوم").slice(0, 180);
  const question = String(body.question || "").trim();
  let image;
  try { image = parseImage(body.imageData); }
  catch (error) { return json({ ok: false, error: error.message }, 400); }

  if (!question && !image) return json({ ok: false, error: "اكتبي السؤال أو أرفقي صورة أولًا." }, 400);
  if (question.length > MAX_QUESTION) return json({ ok: false, error: "السؤال طويل جدًا. اختصريه إلى 12000 حرف." }, 413);
  if (!env.GEMINI_API_KEY) return json({ ok: false, error: "AI_NOT_CONFIGURED" }, 503);

  const systemInstruction = [
    "أنت حموودي، معلم أكاديمي مساعد لطالبة تدرس موادها بالفرنسية.",
    "دورك تعليمي فقط. أجب بالعربية الواضحة مع إبقاء المصطلحات الأساسية بالفرنسية، وقدم خطوات مرتبة وأمثلة عند الحاجة.",
    "لا تخترع بيانات من مقررها أو قواعد محلية غير مؤكدة؛ وضح الافتراضات واطلب من الطالبة مطابقة طريقة الأستاذ.",
    "في المحاسبة المغربية استخدم DH والمصطلحات الفرنسية، وميّز بين SF وSI ولا تجزم بأرقام حسابات غير معطاة.",
    "إذا كانت الصورة غير واضحة أو البيانات ناقصة فقل ذلك صراحة ولا تخمّن.",
    "لا تقدم نفسك كإنسان ولا كرفيق شخصي. اجعل الجواب منظمًا ومناسبًا لشاشة الهاتف."
  ].join("\n");
  const prompt = "المادة: " + subject + "\nالمطلوب: " + mode + "\nالسؤال أو التمرين:\n" +
    (question || "اقرأ الصورة واشرح المطلوب وحلّه خطوة بخطوة.");
  const parts = [{ text: prompt }];
  if (image) parts.push({ inlineData: { mimeType: image.mimeType, data: image.data } });

  const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent", {
      method: "POST",
      headers: { "x-goog-api-key": env.GEMINI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 1800 }
      }),
      signal: AbortSignal.timeout(25000)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Gemini tutor provider error:", response.status, data?.error?.status || "");
      if (response.status === 429 || response.status === 503) {
        return json({ ok: false, error: "حموودي مشغول حاليًا بسبب ضغط الخدمة أو حد الاستخدام المجاني. انتظري قليلًا ثم حاولي مرة ثانية." }, 503);
      }
      return json({ ok: false, error: "تعذر على حموودي الاتصال بخدمة الشرح. تأكدي من إعداد المفتاح ثم حاولي لاحقًا." }, 502);
    }
    const answer = (data.candidates?.[0]?.content?.parts || []).map(part => part.text || "").join("\n").trim();
    if (!answer) return json({ ok: false, error: "لم يصل رد قابل للعرض. جربي صياغة السؤال مرة ثانية." }, 502);
    return json({ ok: true, answer, provider: "gemini" });
  } catch (error) {
    console.error("Gemini tutor request failed:", error?.name || "unknown");
    return json({ ok: false, error: error?.name === "TimeoutError" || error?.name === "AbortError"
      ? "استغرق الرد وقتًا طويلًا. جربي مرة ثانية بسؤال أقصر."
      : "حدث خطأ في الاتصال بخدمة الشرح. حاولي مرة ثانية." }, 502);
  }
}

export async function onRequest({ request }) {
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  return json({ ok: false, error: "Method not allowed" }, 405);
}
