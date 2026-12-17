import { json, readJson, safeEqual, base64ToUtf8, utf8ToBase64 } from "../_shared/http.js";

const REPO = "yjcfc6zzbb-ops/shosho-accounting-exam";
const BRANCH = "shosho-academy-dev-2026-12-04";
const PATH = "content/academy-content.json";
const API = "https://api.github.com/repos/" + REPO + "/contents/" + PATH;

async function readContent(token) {
  const response = await fetch(API + "?ref=" + encodeURIComponent(BRANCH), {
    headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
  });
  if (response.status === 404) return { data: { lessons: [], questions: [] }, sha: null };
  if (!response.ok) throw new Error("GitHub read failed " + response.status);
  const file = await response.json();
  return { data: JSON.parse(base64ToUtf8(file.content)), sha: file.sha };
}

export async function onRequestGet({ env }) {
  if (!env.GITHUB_TOKEN) {
    return json({ ok: false, error: "ADMIN_STORAGE_NOT_CONFIGURED" }, 503);
  }
  try {
    const current = await readContent(env.GITHUB_TOKEN);
    const data = current.data || {};
    const lessons = Array.isArray(data.lessons) ? data.lessons : [];
    const questions = Array.isArray(data.questions) ? data.questions : [];
    return json({ ok: true, lessons, questions });
  } catch (error) {
    console.error("Public content read failed:", error?.message || "unknown");
    return json({ ok: false, error: "تعذر تحميل المحتوى الإضافي الآن." }, 502);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.GITHUB_TOKEN || !env.SHOSHO_ADMIN_PASSWORD) {
    return json({ ok: false, error: "ADMIN_STORAGE_NOT_CONFIGURED" }, 503);
  }
  const parsed = await readJson(request);
  if (parsed.error) return parsed.error;
  const body = parsed.value || {};
  if (!await safeEqual(String(body.password || ""), env.SHOSHO_ADMIN_PASSWORD)) {
    return json({ ok: false, error: "كلمة مرور الإدارة غير صحيحة" }, 401);
  }
  const action = String(body.action || "");
  try {
    const current = await readContent(env.GITHUB_TOKEN);
    const data = current.data || { lessons: [], questions: [] };
    data.lessons = Array.isArray(data.lessons) ? data.lessons : [];
    data.questions = Array.isArray(data.questions) ? data.questions : [];
    if (action === "list") return json({ ok: true, lessons: data.lessons, questions: data.questions });
    if (action === "saveLesson") {
      const item = body.item || {};
      const title = String(item.title || "").trim().slice(0, 140);
      const subject = String(item.subject || "").slice(0, 80);
      const content = String(item.body || "").trim().slice(0, 16000);
      if (!title || !subject || !content) return json({ ok: false, error: "العنوان والمادة والمحتوى مطلوبة" }, 400);
      const id = String(item.id || "");
      const record = { id: id || crypto.randomUUID(), title, subject, body: content, updatedAt: new Date().toISOString() };
      const index = data.lessons.findIndex(x => x.id === id);
      if (index >= 0) data.lessons[index] = record; else data.lessons.unshift(record);
    } else if (action === "deleteLesson") {
      data.lessons = data.lessons.filter(x => x.id !== String(body.id || ""));
    } else if (action === "saveQuestion") {
      const q = body.item || {};
      const subject = String(q.subject || "").slice(0, 80);
      const prompt = String(q.prompt || "").trim().slice(0, 1000);
      const options = Array.isArray(q.options) ? q.options.slice(0, 6).map(x => String(x).slice(0, 300)) : [];
      const answer = Number(q.answer), explanation = String(q.explanation || "").slice(0, 1500);
      if (!subject || !prompt || options.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= options.length) {
        return json({ ok: false, error: "تحققي من نص السؤال والخيارات والإجابة الصحيحة" }, 400);
      }
      data.questions.unshift({ id: crypto.randomUUID(), subject, prompt, options, answer, explanation, createdAt: new Date().toISOString() });
    } else if (action === "deleteQuestion") {
      data.questions = data.questions.filter(x => x.id !== String(body.id || ""));
    } else {
      return json({ ok: false, error: "Unsupported action" }, 400);
    }
    const serialized = JSON.stringify(data, null, 2);
    if (new TextEncoder().encode(serialized).byteLength > 900000) return json({ ok: false, error: "حجم مكتبة المحتوى تجاوز الحد المسموح" }, 413);
    const payload = { message: "Update SHOSHO ACADEMY managed content", branch: BRANCH, content: utf8ToBase64(serialized) };
    if (current.sha) payload.sha = current.sha;
    const saved = await fetch(API, {
      method: "PUT",
      headers: { Authorization: "Bearer " + env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "Content-Type": "application/json", "X-GitHub-Api-Version": "2022-11-28" },
      body: JSON.stringify(payload)
    });
    if (!saved.ok) {
      console.error("Admin content write failed:", saved.status);
      const hint = saved.status === 401 || saved.status === 403
        ? "تحققي من صلاحية Contents: Read and write للتوكن."
        : saved.status === 404 ? "التوكن لا يرى المستودع أو الفرع المحدد."
        : saved.status === 409 || saved.status === 422 ? "قد تكون هناك حماية على الفرع أو تعارض في نسخة الملف."
        : "راجعي إعدادات GITHUB_TOKEN وصلاحيات المستودع.";
      return json({ ok: false, error: "فشل GitHub في حفظ التعديل (HTTP " + saved.status + "). " + hint }, 502);
    }
    return json({ ok: true, lessons: data.lessons, questions: data.questions });
  } catch (error) {
    console.error("Admin API failed:", error?.message || "unknown");
    return json({ ok: false, error: "حدث خطأ أثناء إدارة المحتوى" }, 502);
  }
}

export async function onRequest({ request }) {
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  return json({ ok: false, error: "Method not allowed" }, 405);
}
