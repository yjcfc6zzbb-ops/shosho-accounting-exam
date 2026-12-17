const fs = require("node:fs");
const path = require("node:path");
const { chromium, devices } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;

const baseUrl = process.env.PREVIEW_URL;
if (!baseUrl) throw new Error("PREVIEW_URL is required");

const reportDir = path.join(process.cwd(), "qa-report");
fs.mkdirSync(reportDir, { recursive: true });

const report = {
  preview: baseUrl,
  checkedAt: new Date().toISOString(),
  viewports: [],
  journeys: [],
  api: {},
  accessibility: [],
  failures: []
};

function assert(condition, message) {
  if (!condition) report.failures.push(message);
}

async function dismissConsent(page) {
  const decline = page.locator("#wa-decline");
  if (await decline.count() && await decline.isVisible().catch(() => false)) {
    await decline.click();
  }
}

async function measureLayout(page, name, viewport) {
  const metrics = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    documentHeight: document.documentElement.scrollHeight,
    title: document.title,
    heroVisible: !!document.querySelector(".kingdom-hero") &&
      getComputedStyle(document.querySelector(".kingdom-hero")).display !== "none",
    headingVisible: !!document.querySelector(".reference-copy h1") &&
      document.querySelector(".reference-copy h1").getBoundingClientRect().width > 0,
    failedImages: [...document.images]
      .filter(img => img.getAttribute("src") && img.complete && img.naturalWidth === 0)
      .map(img => img.getAttribute("src"))
  }));
  report.viewports.push({ name, viewport, ...metrics });
  assert(metrics.documentWidth <= metrics.viewportWidth + 2,
    name + ": horizontal overflow (" + metrics.documentWidth + "px > " + metrics.viewportWidth + "px)");
  assert(metrics.heroVisible, name + ": homepage hero is not visible");
  assert(metrics.headingVisible, name + ": reference heading is not visible");
  assert(metrics.failedImages.length === 0,
    name + ": broken images: " + metrics.failedImages.join(", "));
  return metrics;
}

async function auditAccessibility(page, name) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const violations = results.violations.map(item => ({
    id: item.id,
    impact: item.impact,
    help: item.help,
    nodes: item.nodes.slice(0, 8).map(node => ({
      target: node.target,
      summary: node.failureSummary
    }))
  }));
  report.accessibility.push({
    page: name,
    passes: results.passes.length,
    incomplete: results.incomplete.length,
    violations
  });
  const critical = results.violations.filter(item => item.impact === "critical");
  assert(critical.length === 0,
    name + ": " + critical.length + " critical accessibility violation(s)");
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const sizes = [
    { name: "iphone-390", width: 390, height: 844, mobile: true },
    { name: "mobile-430", width: 430, height: 932, mobile: true },
    { name: "tablet-768", width: 768, height: 1024, mobile: false },
    { name: "desktop-1440", width: 1440, height: 900, mobile: false }
  ];

  for (const size of sizes) {
    const device = size.mobile ? devices["iPhone 13"] : {};
    const context = await browser.newContext({
      ...device,
      viewport: { width: size.width, height: size.height },
      isMobile: size.mobile,
      hasTouch: size.mobile,
      serviceWorkers: "block"
    });
    const page = await context.newPage();
    const errors = { console: [], page: [], failedRequests: [], badAssets: [] };
    page.on("console", message => {
      if (message.type() === "error") errors.console.push(message.text());
    });
    page.on("pageerror", error => errors.page.push(error.message));
    page.on("requestfailed", request => {
      if (!new URL(request.url()).pathname.startsWith("/api/")) {
        errors.failedRequests.push({ url: request.url(), error: request.failure()?.errorText });
      }
    });
    page.on("response", response => {
      const url = new URL(response.url());
      if (response.status() >= 400 && !url.pathname.startsWith("/api/")) {
        errors.badAssets.push({ url: response.url(), status: response.status() });
      }
    });

    const homeResponse = await page.goto(baseUrl + "/", { waitUntil: "networkidle", timeout: 45000 });
    assert(homeResponse && homeResponse.status() === 200, size.name + ": homepage did not return HTTP 200");
    await dismissConsent(page);
    await page.waitForTimeout(1200);
    const homeMetrics = await measureLayout(page, size.name, { width: size.width, height: size.height });
    assert(homeMetrics.title === "Shosho Academy ♡", size.name + ": unexpected homepage title");
    await page.screenshot({ path: path.join(reportDir, size.name + "-home.png"), fullPage: true });

    if (size.name === "iphone-390" || size.name === "desktop-1440") {
      await auditAccessibility(page, size.name + "-home");
    }

    if (size.name === "iphone-390") {
      // Lessons: the curriculum hub should open and expose the subject cards.
      await page.locator('[data-page="materials"]').first().click();
      await page.locator("#curriculumHub").waitFor({ state: "visible", timeout: 10000 });
      const subjectCards = await page.locator("#curriculumHub [data-subject]").count();
      assert(subjectCards >= 7, "curriculum hub did not render its subject cards");
      report.journeys.push({ name: "lessons", result: "passed", subjectCards });
      await page.screenshot({ path: path.join(reportDir, "lessons.png"), fullPage: true });

      // Planner: add a task in the isolated browser context and verify it renders.
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await dismissConsent(page);
      await page.locator('[data-page="planner"]').first().click();
      await page.locator("#ss-task-text").waitFor({ state: "visible", timeout: 10000 });
      await page.locator("#ss-task-text").fill("QA temporary study task");
      await page.locator("#ss-task-add").click();
      const taskVisible = await page.locator("#ss-page .ss-task").filter({ hasText: "QA temporary study task" }).count();
      assert(taskVisible === 1, "planner could not add and render a task");
      report.journeys.push({ name: "planner-add-task", result: taskVisible === 1 ? "passed" : "failed" });

      // Mind map: create a temporary map in this disposable browser context.
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await dismissConsent(page);
      await page.locator('[data-page="tools"]').first().click();
      await page.locator("#ss-map-root").waitFor({ state: "visible", timeout: 10000 });
      await page.locator("#ss-map-root").fill("QA study topic");
      await page.locator("#ss-map-nodes").fill("Definition, Calculation, Example");
      await page.locator("#ss-map-create").click();
      const mapRoot = await page.locator("#ss-map-view .ss-map-root").count();
      const mapNodes = await page.locator("#ss-map-view .ss-map-node").count();
      assert(mapRoot === 1 && mapNodes === 3, "mind map did not render its root and all three branches");
      report.journeys.push({ name: "mindmap-create", result: mapRoot === 1 && mapNodes === 3 ? "passed" : "failed", mapRoot, mapNodes });

      // Tutor: open it from the suite navigation; the decorative afterglow shortcuts are intentionally hidden by the reference-matched theme.
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await dismissConsent(page);
      await page.locator('[data-page="tools"]').first().click();
      await page.locator("#shoshoSuite").waitFor({ state: "visible", timeout: 10000 });
      await page.locator('#shoshoSuite [data-ss="tutor"]').click();
      const tutorVisible = await page.locator("#ss-ai-question").isVisible().catch(() => false);
      assert(tutorVisible, "tutor interface did not open from the suite navigation");
      report.journeys.push({ name: "tutor-ui", result: tutorVisible ? "passed" : "failed" });

      // Public lesson/question library: open the student-facing content page without admin credentials.
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await dismissConsent(page);
      await page.locator('[data-page="tools"]').first().click();
      await page.locator("#shoshoSuite").waitFor({ state: "visible", timeout: 10000 });
      await page.locator('#shoshoSuite [data-ss="dashboard"]').click();
      await page.locator('#shoshoSuite [data-ss="custom"]').click();
      await page.locator("#ss-custom-public").waitFor({ state: "visible", timeout: 10000 });
      report.journeys.push({
        name: "public-content-ui",
        result: "passed",
        message: (await page.locator("#ss-custom-public").innerText()).slice(0, 180)
      });

      // Achievements: the badge page should render all six badges.
      await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
      await dismissConsent(page);
      await page.locator('.reference-gate[data-page="achievements"]').click();
      const badges = await page.locator("#ss-page .ss-badge").count();
      assert(badges === 6, "achievements page did not render six badges");
      report.journeys.push({ name: "achievements", result: badges === 6 ? "passed" : "failed", badges });

      // Public content: GET should return published content or a clear missing-secret response, never 405.
      const publicContent = await page.request.get(baseUrl + "/api/admin");
      let publicContentBody = {};
      try { publicContentBody = await publicContent.json(); } catch (_) {}
      assert([200, 503].includes(publicContent.status()),
        "public content endpoint returned unexpected status " + publicContent.status());
      if (publicContent.status() === 200) {
        assert(publicContentBody.ok === true &&
          Array.isArray(publicContentBody.lessons) &&
          Array.isArray(publicContentBody.questions),
          "public content endpoint returned an invalid payload");
      }
      report.api.publicContent = {
        status: publicContent.status(),
        configured: publicContent.status() === 200,
        lessonCount: Array.isArray(publicContentBody.lessons) ? publicContentBody.lessons.length : null,
        questionCount: Array.isArray(publicContentBody.questions) ? publicContentBody.questions.length : null
      };

      await page.screenshot({ path: path.join(reportDir, "achievements.png"), fullPage: true });
    }

    report.viewports[report.viewports.length - 1].browserErrors = errors;
    assert(errors.page.length === 0, size.name + ": uncaught page errors: " + errors.page.join(" | "));
    assert(errors.failedRequests.length === 0,
      size.name + ": failed asset requests: " + JSON.stringify(errors.failedRequests));
    assert(errors.badAssets.length === 0,
      size.name + ": failed asset responses: " + JSON.stringify(errors.badAssets));
    await context.close();
  }

  // Exam: verify the page and that the first question opens; do not submit.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, ...devices["iPhone 13"], serviceWorkers: "block" });
    const page = await context.newPage();
    const response = await page.goto(baseUrl + "/exam.html", { waitUntil: "networkidle", timeout: 45000 });
    assert(response && response.status() === 200, "exam page did not return HTTP 200");
    await dismissConsent(page);
    await page.locator("#start").click();
    await page.locator("#exam").waitFor({ state: "visible", timeout: 10000 });
    const question = (await page.locator("#question").innerText()).trim();
    const inputs = await page.locator("#tableMount input").count();
    assert(question.length > 0 && inputs > 0, "exam did not render its first question and answer fields");
    report.journeys.push({ name: "exam-start", result: question.length > 0 && inputs > 0 ? "passed" : "failed", question, inputs });
    await auditAccessibility(page, "exam-mobile");
    await page.screenshot({ path: path.join(reportDir, "exam-mobile.png"), fullPage: true });
    await context.close();
  }

  // Admin: inspect only the login surface; never enter credentials.
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, ...devices["iPhone 13"], serviceWorkers: "block" });
    const page = await context.newPage();
    const response = await page.goto(baseUrl + "/admin.html", { waitUntil: "networkidle", timeout: 45000 });
    assert(response && response.status() === 200, "admin page did not return HTTP 200");
    await dismissConsent(page);
    const loginVisible = await page.locator("#password").isVisible() &&
      await page.locator("#loginBtn").isVisible();
    assert(loginVisible, "admin login form is missing");
    report.journeys.push({ name: "admin-login-ui", result: loginVisible ? "passed" : "failed" });
    await auditAccessibility(page, "admin-mobile");
    await page.screenshot({ path: path.join(reportDir, "admin-mobile.png"), fullPage: true });
    await context.close();
  }

  // API contract checks use deliberately invalid, non-mutating payloads.
  {
    const request = await browser.newContext();
    const getAdmin = await request.request.get(baseUrl + "/api/admin");
    const getTutor = await request.request.get(baseUrl + "/api/tutor");
    const getAiTeam = await request.request.get(baseUrl + "/api/ai-team");
    const getNotify = await request.request.get(baseUrl + "/api/notify");
    const tutor = await request.request.post(baseUrl + "/api/tutor", { data: { question: "" } });
    const notify = await request.request.post(baseUrl + "/api/notify", { data: { event: "invalid_probe" } });
    const aiTeam = await request.request.post(baseUrl + "/api/ai-team", { data: { task: "probe" } });
    const admin = await request.request.post(baseUrl + "/api/admin", {
      data: { password: "qa-invalid-password", action: "list" }
    });
    const statuses = {
      getAdmin: getAdmin.status(),
      getTutor: getTutor.status(),
      getAiTeam: getAiTeam.status(),
      getNotify: getNotify.status(),
      tutorInvalid: tutor.status(),
      notifyInvalid: notify.status(),
      aiTeamUnauthorized: aiTeam.status(),
      adminInvalidPassword: admin.status()
    };
    assert([200, 503].includes(statuses.getAdmin), "GET /api/admin must return public content or a missing-secret status");
    assert(statuses.getTutor === 405, "GET /api/tutor should be rejected with 405");
    assert(statuses.getAiTeam === 405, "GET /api/ai-team should be rejected with 405");
    assert(statuses.getNotify === 405, "GET /api/notify should be rejected with 405");
    assert(statuses.tutorInvalid === 400, "invalid tutor payload should return 400");
    assert(statuses.notifyInvalid === 400, "invalid notification event should return 400");
    assert(statuses.aiTeamUnauthorized === 401, "AI review endpoint should require its private token");
    assert([401, 503].includes(statuses.adminInvalidPassword), "admin should reject an invalid password or report missing secrets");
    report.api.contracts = statuses;
    await request.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(reportDir, "report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({
    preview: baseUrl,
    viewportRuns: report.viewports.length,
    journeys: report.journeys,
    api: report.api,
    accessibility: report.accessibility.map(x => ({
      page: x.page,
      violations: x.violations.length,
      critical: x.violations.filter(v => v.impact === "critical").length,
      serious: x.violations.filter(v => v.impact === "serious").length
    })),
    failures: report.failures
  }, null, 2));
  if (report.failures.length) process.exit(1);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
