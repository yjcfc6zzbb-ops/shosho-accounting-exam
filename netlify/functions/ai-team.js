const handler = require("../../api/ai-team.js");

exports.handler = async function (event) {
  try {
    return await handler(event);
  } catch (error) {
    console.error("AI team function failed:", error?.message || "unknown");
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      body: JSON.stringify({ ok: false, error: "حدث خطأ غير متوقع في فريق المراجعة." })
    };
  }
};
