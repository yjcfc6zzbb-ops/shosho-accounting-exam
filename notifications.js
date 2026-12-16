(() => {
  "use strict";
  const CONSENT_KEY = "shosho_ntfy_notice_consent_v1";
  let lastSentAt = 0;

  async function send(event, details = {}) {
    if (localStorage.getItem(CONSENT_KEY) !== "yes") {
      return { ok: false, reason: "consent_not_granted" };
    }
    const now = Date.now();
    if (now - lastSentAt < 1800) {
      return { ok: false, reason: "throttled" };
    }
    lastSentAt = now;

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event, ...details })
      });
      const raw = await response.text();
      let data = {};
      try { data = raw ? JSON.parse(raw) : {}; } catch (_) {
        data = { responseText: raw.slice(0, 300) };
      }
      const result = { ok: response.ok && data.ok === true, status: response.status, data };
      window.ShoshoNotify.lastResult = result;
      if (!result.ok) console.error("[ShoshoNotify] API rejected notification:", result);
      else console.info("[ShoshoNotify] Notification accepted by API:", event);
      return result;
    } catch (error) {
      const result = { ok: false, reason: "network_error", message: error && error.message ? error.message : "Network error" };
      window.ShoshoNotify.lastResult = result;
      console.error("[ShoshoNotify] Could not reach /api/notify:", result);
      return result;
    }
  }

  function showConsent() {
    const savedConsent = localStorage.getItem(CONSENT_KEY);
    if (savedConsent === "yes") { send("visit"); return; }
    if (savedConsent === "no") return;
    const panel = document.createElement("section");
    panel.id = "whatsapp-consent";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "إعداد التنبيهات");
    panel.innerHTML = `
      <div class="wa-consent-card">
        <strong>إشعارات وتنبيهات · تنبيه مهم</strong>
        <p>إذا وافقتِ، ستصل لصاحب الموقع تنبيهات عند دخولك، وعند إنجاز مهام الدراسة أو إجابات التدريب وتسليم الاختبار، مع النقاط والنتائج فقط. لن يتم إرسال ملاحظاتك أو ملفاتك أو أسئلة حموودي.</p>
        <p class="wa-consent-ar" dir="rtl">بموافقتك ستصل لصاحب الموقع تنبيهات عن دخولك وإنجازات الدراسة ونتائج التدريب والاختبار. لن يتم إرسال ملاحظاتك أو ملفاتك أو أسئلة حموودي.</p>
        <div class="wa-consent-actions">
          <button type="button" id="wa-allow">موافقة وتفعيل التنبيهات</button>
          <button type="button" id="wa-decline">لا شكرا</button>
        </div>
      </div>`;
    document.body.appendChild(panel);
    document.getElementById("wa-allow").addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "yes");
      panel.remove();
      send("visit");
    });
    document.getElementById("wa-decline").addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "no");
      panel.remove();
    });
  }

  const style = document.createElement("style");
  style.textContent = `
    #whatsapp-consent{position:fixed;inset:0;z-index:99999;background:rgba(3,9,18,.82);display:grid;place-items:center;padding:18px}
    .wa-consent-card{width:min(100%,480px);background:#142238;border:1px solid #8c7544;border-radius:18px;padding:20px;color:#f4f6fb;box-shadow:0 20px 70px #0009;font-family:system-ui,sans-serif}
    .wa-consent-card strong{color:#f5dfa6;font-size:17px}
    .wa-consent-card p{font-size:13px;line-height:1.7;color:#d2dbea}
    .wa-consent-card .wa-consent-ar{text-align:right}
    .wa-consent-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:16px}
    .wa-consent-actions button{border:1px solid #8c7544;border-radius:10px;padding:11px 13px;font-weight:700;background:#e8c982;color:#182235}
    .wa-consent-actions button+button{background:#1a2940;color:#f4f6fb;border-color:#40536d}
  `;
  document.head.appendChild(style);
  window.ShoshoNotify = { send, lastResult: null };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showConsent, { once: true });
  } else {
    showConsent();
  }
})();