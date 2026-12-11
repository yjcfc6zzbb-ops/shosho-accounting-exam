const assert = require("node:assert/strict");
const handler = require("../api/ai-team.js");

async function run() {
  delete process.env.GROQ_API_KEY;
  delete process.env.OPENROUTER_API_KEY;
  process.env.AI_TEAM_TOKEN = "test-team-token";

  const wrongMethod = await handler({ httpMethod: "GET", headers: {} });
  assert.equal(wrongMethod.statusCode, 405, "GET must be rejected");

  const unauthorized = await handler({
    httpMethod: "POST",
    headers: { "x-shosho-team-token": "wrong-token" },
    body: JSON.stringify({ task: "review" })
  });
  assert.equal(unauthorized.statusCode, 401, "requests without the private team token must be rejected");

  const notConfigured = await handler({
    httpMethod: "POST",
    headers: { "x-shosho-team-token": "test-team-token" },
    body: JSON.stringify({ task: "review" })
  });
  assert.equal(notConfigured.statusCode, 503, "provider keys must be required before outbound requests");

  console.log("AI team endpoint security checks passed.");
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
