const adminHandler = require("../../api/admin.js");

exports.handler = async function (event) {
  let body;
  if (event.body) {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf8")
      : event.body;
    try { body = JSON.parse(raw); }
    catch (_) {
      return { statusCode: 400, headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ ok: false, error: "Invalid JSON" }) };
    }
  }
  const req = { method: event.httpMethod, body };
  let statusCode = 200;
  const headers = {};
  let responseBody = "";
  const res = {
    set statusCode(value) { statusCode = value; },
    get statusCode() { return statusCode; },
    setHeader(name, value) { headers[name] = value; },
    end(value) { responseBody = value == null ? "" : String(value); }
  };
  try {
    await adminHandler(req, res);
    return { statusCode, headers, body: responseBody };
  } catch (error) {
    console.error("Netlify admin adapter failed:", error && error.message);
    return { statusCode: 500, headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ ok: false, error: "حدث خطأ غير متوقع في لوحة الإدارة." }) };
  }
};
