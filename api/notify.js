const ALLOWED = new Set(["visit", "quiz_answer", "exam_result", "study_activity"]);
const NTFY_TOPIC = "shosho-academy-6f2c9a81d4e7b305c8f1a9d2e6b4c703";

function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function rfc2047(value) {
  return "=?UTF-8?B?" + Buffer.from(value, "utf8").toString("base64") + "?=";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "Method not allowed" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (_) { return reply(res, 400, { ok: false, error: "Invalid JSON" }); }
  }
  if (!body || !ALLOWED.has(body.event)) return reply(res, 400, { ok: false, error: "Unsupported event" });

  let title = "أكاديمية شوشو";
  let message = "";
  let tags = "bell";

  if (body.event === "visit") {
    title = "دخول شوشو للموقع";
    message = "اختبار اتصال الإشعارات من موقع أكاديمية المحاسبة.";
    tags = "door";
  } else if (body.event === "quiz_answer") {
    const correct = body.correct === true;
    const count = Number.isInteger(body.correctTotal) ? Math.max(0, Math.min(500, body.correctTotal)) : 0;
    title = correct ? "إجابة صحيحة" : "إجابة غير صحيحة";
    message = "أجابت شوشو عن سؤال تدريب.\n" +
      (correct ? "الإجابة صحيحة ✅" : "الإجابة غير صحيحة ❌") +
      "\nمجموع الإجابات الصحيحة حتى الآن: " + count;
    tags = correct ? "white_check_mark" : "x";
  } else if (body.event === "study_activity") {
    const xp = Number.isInteger(body.xp) ? Math.max(0, Math.min(100, body.xp)) : 0;
    title = "إنجاز دراسي جديد لشوشو";
    message = "أكملت شوشو نشاطًا دراسيًا في الأكاديمية.\nنقاط الإنجاز: " + xp;
    tags = "books";
  } else {
    const score = Number(body.score);
    const max = Number(body.max);
    const correct = Number(body.correct);
    const total = Number(body.total);
    if (![score, max, correct, total].every(Number.isFinite)) return reply(res, 400, { ok: false, error: "Invalid result data" });
    const safeMax = Math.max(0, Math.min(1000, max));
    const safeTotal = Math.max(0, Math.min(500, total));
    const safeCorrect = Math.max(0, Math.min(safeTotal, correct));
    title = "شوشو أنهت امتحان المحاسبة";
    message = "النتيجة: " + Math.max(0, Math.min(safeMax, score)).toFixed(2) + "/" + safeMax +
      "\nالإجابات الصحيحة: " + safeCorrect + " من " + safeTotal +
      "\nالخاطئة أو الفارغة: " + (safeTotal - safeCorrect);
    tags = "trophy";
  }

  try {
    const response = await fetch("https://ntfy-me.com/" + NTFY_TOPIC, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Title": rfc2047(title),
        "Priority": body.event === "exam_result" ? "high" : "default",
        "Tags": tags
      },
      body: message
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("ntfy delivery failed:", response.status, detail.slice(0, 300));
      return reply(res, 502, { ok: false, error: "Notification provider rejected the message", providerStatus: response.status });
    }
    return reply(res, 200, { ok: true });
  } catch (error) {
    const diagnostic = error && error.cause && error.cause.code
      ? String(error.cause.code)
      : (error && error.message ? String(error.message).slice(0, 180) : "unknown");
    console.error("ntfy notification error:", diagnostic);
    return reply(res, 502, { ok: false, error: "Unable to send notification", diagnostic });
  }
};
