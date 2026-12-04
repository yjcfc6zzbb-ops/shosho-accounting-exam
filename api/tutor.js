const MAX_QUESTION = 12000;
const MAX_IMAGE_DATA = 4300000;

function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function parseImage(imageData) {
  if (!imageData) return null;
  if (typeof imageData !== "string" || imageData.length > MAX_IMAGE_DATA) {
    throw new Error("الصورة أكبر من الحد المسموح. استخدمي صورة حتى 3MB.");
  }
  const match = imageData.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw new Error("صيغة الصورة غير مدعومة. استخدمي PNG أو JPG أو WEBP.");
  return { mimeType: match[1], data: match[2] };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "Method not allowed" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); }
    catch (_) { return reply(res, 400, { ok: false, error: "Invalid JSON" }); }
  }

  const subject = String(body?.subject || "").slice(0, 80);
  const mode = String(body?.mode || "اشرح المفهوم").slice(0, 180);
  const question = String(body?.question || "").trim();
  let image;
  try { image = parseImage(body?.imageData); }
  catch (error) { return reply(res, 400, { ok: false, error: error.message }); }

  if (!question && !image) return reply(res, 400, { ok: false, error: "اكتبي السؤال أو أرفقي صورة أولًا." });
  if (question.length > MAX_QUESTION) return reply(res, 413, { ok: false, error: "السؤال طويل جدًا. اختصريه إلى 12000 حرف." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return reply(res, 503, { ok: false, error: "AI_NOT_CONFIGURED" });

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

  // Gemini 2.5 generation access is restricted for new projects.
  // Flash-Lite is the lower-cost current model for this tutoring workload.
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) + ":generateContent", {
      method: "POST",
      headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 1800 }
      }),
      signal: controller.signal
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Gemini tutor provider error:", upstream.status, data?.error?.status || "");
      if (upstream.status === 429 || upstream.status === 503) {
        return reply(res, 503, { ok: false, error: "حموودي مشغول حاليًا بسبب ضغط الخدمة أو حد الاستخدام المجاني. انتظري قليلًا ثم حاولي مرة ثانية." });
      }
      return reply(res, 502, { ok: false, error: "تعذر على حموودي الاتصال بخدمة الشرح. تأكدي من إعداد المفتاح ثم حاولي لاحقًا." });
    }

    const answer = (data.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("\n").trim();

    if (!answer) {
      const reason = data.promptFeedback?.blockReason;
      console.error("Gemini returned no text:", reason || "empty response");
      return reply(res, 502, { ok: false, error: "لم يصل رد قابل للعرض. جربي صياغة السؤال مرة ثانية." });
    }
    return reply(res, 200, { ok: true, answer, provider: "gemini" });
  } catch (error) {
    console.error("Gemini tutor request failed:", error?.name || "unknown");
    const message = error?.name === "AbortError"
      ? "استغرق الرد وقتًا طويلًا. جربي مرة ثانية بسؤال أقصر."
      : "حدث خطأ في الاتصال بخدمة الشرح. حاولي مرة ثانية.";
    return reply(res, 502, { ok: false, error: message });
  } finally {
    clearTimeout(timeout);
  }
};
