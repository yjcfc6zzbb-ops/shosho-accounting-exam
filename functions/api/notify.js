import { json, readJson } from "../_shared/http.js";

const ALLOWED = new Set(["visit", "quiz_answer", "exam_result", "study_activity"]);
function rfc2047(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return "=?UTF-8?B?" + btoa(binary) + "?=";
}

export async function onRequestPost({ request, env }) {
  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const body = parsed.value || {};
  if (!ALLOWED.has(body.event)) return json({ ok: false, error: "Unsupported event" }, 400);
  if (!env.NTFY_TOPIC) return json({ ok: false, error: "NOTIFICATION_NOT_CONFIGURED" }, 503);

  let title = "أكاديمية شوشو", message = "", tags = "bell";
  if (body.event === "visit") {
    title = "دخول شوشو للموقع";
    message = "اختبار اتصال الإشعارات من موقع أكاديمية المحاسبة.";
    tags = "door";
  } else if (body.event === "quiz_answer") {
    const correct = body.correct === true;
    const count = Number.isInteger(body.correctTotal) ? Math.max(0, Math.min(500, body.correctTotal)) : 0;
    title = correct ? "إجابة صحيحة" : "إجابة غير صحيحة";
    message = "أجابت شوشو عن سؤال تدريب.\n" + (correct ? "الإجابة صحيحة ✅" : "الإجابة غير صحيحة ❌") +
      "\nمجموع الإجابات الصحيحة حتى الآن: " + count;
    tags = correct ? "white_check_mark" : "x";
  } else if (body.event === "study_activity") {
    const xp = Number.isInteger(body.xp) ? Math.max(0, Math.min(100, body.xp)) : 0;
    title = "إنجاز دراسي جديد لشوشو";
    message = "أكملت شوشو نشاطًا دراسيًا في الأكاديمية.\nنقاط الإنجاز: " + xp;
    tags = "books";
  } else {
    const score = Number(body.score), max = Number(body.max), correct = Number(body.correct), total = Number(body.total);
    if (![score, max, correct, total].every(Number.isFinite)) return json({ ok: false, error: "Invalid result data" }, 400);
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
    const response = await fetch("https://ntfy-me.com/" + encodeURIComponent(env.NTFY_TOPIC), {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Title": rfc2047(title),
        "Priority": body.event === "exam_result" ? "high" : "default",
        "Tags": tags
      },
      body: message,
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) {
      console.error("Notification delivery failed:", response.status);
      return json({ ok: false, error: "Notification provider rejected the message", providerStatus: response.status }, 502);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("Notification request failed:", error?.name || "unknown");
    return json({ ok: false, error: "Unable to send notification" }, 502);
  }
}

export async function onRequest({ request }) {
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  return json({ ok: false, error: "Method not allowed" }, 405);
}
