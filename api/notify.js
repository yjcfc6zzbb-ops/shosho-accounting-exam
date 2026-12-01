const ALLOWED = new Set(["visit", "quiz_answer", "exam_result"]);

function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "Method not allowed" });

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  const to = process.env.TWILIO_WHATSAPP_TO;
  if (!sid || !token || !from || !to) {
    return reply(res, 500, { ok: false, error: "WhatsApp notification settings are incomplete" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (_) { return reply(res, 400, { ok: false, error: "Invalid JSON" }); }
  }
  if (!body || !ALLOWED.has(body.event)) return reply(res, 400, { ok: false, error: "Unsupported event" });

  let message = "";
  if (body.event === "visit") {
    message = "🔔 دخلت شوشو إلى موقع أكاديمية المحاسبة.";
  } else if (body.event === "quiz_answer") {
    const correct = body.correct === true;
    const count = Number.isInteger(body.correctTotal) ? Math.max(0, Math.min(500, body.correctTotal)) : 0;
    message = "📝 أجابت شوشو عن سؤال تدريب: " + (correct ? "إجابة صحيحة ✅" : "إجابة غير صحيحة ❌") + "\nإجمالي الإجابات الصحيحة في التدريب: " + count;
  } else {
    const score = Number(body.score);
    const max = Number(body.max);
    const correct = Number(body.correct);
    const total = Number(body.total);
    if (![score, max, correct, total].every(Number.isFinite)) return reply(res, 400, { ok: false, error: "Invalid result data" });
    const safeMax = Math.max(0, Math.min(1000, max));
    const safeTotal = Math.max(0, Math.min(500, total));
    const safeCorrect = Math.max(0, Math.min(safeTotal, correct));
    message = "🏁 سلّمت شوشو اختبار المحاسبة.\nالنتيجة: " + Math.max(0, Math.min(safeMax, score)).toFixed(2) + "/" + safeMax + "\nإجابات صحيحة: " + safeCorrect + " من " + safeTotal + "\nإجابات غير صحيحة أو فارغة: " + (safeTotal - safeCorrect);
  }

  try {
    const params = new URLSearchParams({ From: from, To: to, Body: message });
    const auth = Buffer.from(sid + ":" + token).toString("base64");
    const response = await fetch("https://api.twilio.com/2010-04-01/Accounts/" + encodeURIComponent(sid) + "/Messages.json", {
      method: "POST",
      headers: { "Authorization": "Basic " + auth, "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString()
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Twilio message failed:", response.status, result.code || "unknown");
      return reply(res, 502, { ok: false, error: "WhatsApp provider rejected the message", code: result.code || null });
    }
    return reply(res, 200, { ok: true });
  } catch (error) {
    console.error("WhatsApp notification error:", error && error.message ? error.message : "unknown");
    return reply(res, 502, { ok: false, error: "Unable to send WhatsApp notification" });
  }
};
