# SHOSHO ACADEMY

Private bilingual learning platform for Shosho. Development work is maintained on branch `shosho-academy-dev-2026-12-04`; the `main` branch remains the production baseline.

## Cloudflare Pages deployment

The active development hosting path is Cloudflare Pages.

- Cloudflare Pages project: `shosho-accounting-exam`
- Development branch: `shosho-academy-dev-2026-12-04`
- Production branch: `main` (do not change or merge without explicit approval)
- Build command: `node scripts/cloudflare-build.js`
- Build output directory: `dist`

The build script copies only public frontend assets into `dist/`, excludes server source and managed content, and writes a Pages `_routes.json` so only `/api/*` invokes Pages Functions.

For branch previews, configure environment variables in Cloudflare Pages → project → Settings → Variables and Secrets. Add secrets to the **Preview** environment while testing the development branch. Do not add development credentials to Production unless the user explicitly approves production setup.

### Required Cloudflare secrets

| Variable | Used by |
| --- | --- |
| `GEMINI_API_KEY` | `/api/tutor` — AI study tutor |
| `GROQ_API_KEY` | `/api/ai-team` — independent code/design review |
| `OPENROUTER_API_KEY` | `/api/ai-team` — second independent review provider |
| `AI_TEAM_TOKEN` | `/api/ai-team` — protects access to the review endpoint |
| `GITHUB_TOKEN` | `/api/admin` — read/write managed lessons and questions on the development branch |
| `SHOSHO_ADMIN_PASSWORD` | `/api/admin` — password for the private content dashboard |
| `NTFY_TOPIC` | `/api/notify` — private notification topic |

Optional variable:

- `GEMINI_MODEL`: override the Gemini model used by the tutor. If omitted, the function uses its code default.
- `AI_GATEWAY_ROOT`: optional Cloudflare AI Gateway root URL, e.g. `https://gateway.ai.cloudflare.com/v1/<account-id>/<gateway-id>` (Preview only).
- `AI_GATEWAY_TOKEN`: optional Cloudflare AI Gateway authorization token (Preview Secret).
- `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `WORKERS_AI_MODEL`: optional Workers AI text fallback settings (Preview only).

Keep all values server-side as Cloudflare Secrets. Never put API keys, passwords, or tokens in HTML, CSS, frontend JavaScript, committed config, screenshots, issue comments, or logs. Use a fine-grained GitHub token scoped only to this repository with Contents: Read and write for the admin content workflow.

After changing Cloudflare variables, trigger a new Preview deployment or push a new commit to the development branch. Test the tutor, admin read/write flow, notification delivery, and AI review endpoint with their required secrets configured. The automated API contract workflow checks safe unauthenticated/invalid-input behavior; it does not prove that secret-backed provider calls work unless those integrations are explicitly exercised.

## Legacy hosting files

The repository retains Netlify configuration and function adapters for historical compatibility. They are not the active Cloudflare Pages build path. Do not switch hosting providers or alter DNS as part of routine development.

## Current platform capabilities

- Subject curriculum hub for the approved subjects and Excel Academy.
- Bilingual lesson notes, key terms, examples, and a 30-chapter Arabic study guide for *Candide*.
- SHOSHO GUIDE walkthrough, searchable FAQ, glossary, and persistent help button.
- Local progress tracking, study planner, calendar dates, notes, digital file shelf, focus timer, and personal study board.
- AI study tutor endpoint using Gemini with server-side key handling and image-based exercise explanations (PNG/JPG/WEBP), optional Cloudflare AI Gateway routing, and optional text-only Workers AI fallback.
- Lazy-loaded study enhancements: PDF.js text extraction (first six pages, 6MB file limit), optional Tesseract OCR (first two pages), Fuse.js fuzzy search, KaTeX math rendering, and subtle GSAP motion. PDF extraction and OCR run locally in the browser; text is sent to the tutor only after the student submits.
- Password-protected content dashboard for publishing lessons and multiple-choice questions to the development branch.
- Consent-based NTFY notifications for visits, practice answers, exam results, and study activity.
- Two-provider AI review endpoint using Groq and OpenRouter, protected by a server-side team token, with optional Cloudflare AI Gateway routing.
- Optional manual Promptfoo regression evaluation for tutor prompts; it runs only when a separate GitHub Actions `GEMINI_API_KEY` secret is configured.

## Storage and privacy

Browser-based notes, tasks, uploaded files, progress, mind maps, and personal study board are stored locally in the current browser/device. They do not automatically synchronize across devices. The managed content dashboard stores published lesson and question content in this repository's development branch. AI questions are sent to the configured AI provider only after the student submits them; the site does not save the question text.

## Development and verification

- Read `AGENTS.md` before making code changes.
- GitHub Copilot-specific guidance is in `.github/copilot-instructions.md`.
- Cloudflare build and API contract checks: `.github/workflows/cloudflare-preview-check.yml`.
- Mobile browser checks: `.github/workflows/mobile-browser-check.yml`.
- Automated WCAG checks using Playwright + axe: `.github/workflows/accessibility-audit.yml`.
- Lighthouse performance reports for home, exam, and admin pages: `.github/workflows/lighthouse-performance.yml` (runs on development pushes, weekly, or manually).
- GitHub Actions security scanning with zizmor: `.github/workflows/workflow-security.yml`.
- Claude Code project instructions, subagents, and reusable skills: `CLAUDE.md` and `.claude/`.
- Optional Claude Code agent guidance is retained in `CLAUDE.md` and `.claude/`; no paid Claude API workflow is enabled.
- GitHub Actions syntax linting with actionlint: `.github/workflows/actionlint.yml`.
- CodeQL security analysis: `.github/workflows/codeql.yml`.
- Dependabot updates GitHub Actions: `.github/dependabot.yml`.
- Review artifacts and logs in the repository's Actions tab; performance and accessibility reports are retained as workflow artifacts.
- Keep changes on the development branch and inspect the GitHub Actions reports before proposing a merge.
- A green workflow only proves the checks it actually runs. Secrets-backed integrations need separate runtime tests after secrets are configured.

## Deployment safety

Do not merge the development branch into `main` until the Cloudflare preview has been tested on an iPhone, all required secrets are configured in the intended environment, and the user explicitly approves the production change. Keep the existing production deployment available as a rollback.

## SHOSHO CODE LAB

- Project-local engineering knowledge base: [`docs/code-lab/README.md`](docs/code-lab/README.md).
- Includes curated technology references, frontend foundations, animation, JavaScript, quality/security/performance guidance and an implementation playbook.
- Documentation only: no new runtime dependencies or student-facing assets are installed by this addition.

## Optional developer design toolkit

- `docs/design-toolkit.md` explains the Hallmark skill, 21st.dev MCP, Hairline and Meta Astryx, including compatibility and licensing.
- `bash scripts/setup-design-tools.sh` installs Hallmark locally for Codex-compatible agent workflows.
- The root `.mcp.json` configures the official 21st.dev MCP endpoint; complete OAuth in your local coding client. No credentials are committed.
- Hairline remains optional and is not bundled into the site. Astryx is documentation/reference-only until an approved React 19 migration.
- These tools do not affect the student runtime or Cloudflare production deployment.
