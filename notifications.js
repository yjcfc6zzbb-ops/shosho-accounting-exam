(() => {
  "use strict";
  const CONSENT_KEY = "shosho_whatsapp_notice_consent";
  let lastSentAt = 0;

  async function send(event, details = {}) {
    if (localStorage.getItem(CONSENT_KEY) !== "yes") return;
    const now = Date.now();
    if (now - lastSentAt < 1800) return;
    lastSentAt = now;
    try {
      await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event, ...details }),
        keepalive: true
      });
    } catch (_) {
      // Notifications are optional and must never interrupt studying.
    }
  }

  function showConsent() {
    const savedConsent = localStorage.getItem(CONSENT_KEY);
    if (savedConsent === "yes") { send("visit"); return; }
    if (savedConsent === "no") return;
    const panel = document.createElement("section");
    panel.id = "whatsapp-consent";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "إعداد إشعارات واتساب");
    panel.innerHTML = `
      <div class="wa-consent-card">
        <strong>إشعارات واتساب · تنبيه مهم</strong>
        <p>إذا وافقتِ، سيصل لصاحب الموقع إشعار عند دخولك، وعند إجابتك على أسئلة التدريب أو تسليم الاختبار، مع نتيجة صح أو خطأ والنتيجة الإجمالية فقط. لن يتم إرسال نص إجاباتك.</p>
        <p class="wa-consent-ar" dir="rtl">بموافقتك سيتم إرسال إشعارات عن دخولك وإجاباتك ونتيجة الاختبار إلى صاحب الموقع عبر واتساب. لن يتم إرسال نص إجاباتك.</p>
        <div class="wa-consent-actions">
          <button type="button" id="wa-allow">موافقة وتفعيل الإشعارات</button>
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
  window.ShoshoNotify = { send };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showConsent, { once: true });
  } else {
    showConsent();
  }
})();