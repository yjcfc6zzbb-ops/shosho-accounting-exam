# Shosho Academy — free-first AI and study toolkit

This toolkit is designed for the existing static HTML/CSS/JavaScript frontend and Cloudflare Pages Functions. It does not require React, a database, a paid server, or changes to the production branch.

## Integrated in the development branch

| Tool | Use | License / cost notes |
|---|---|---|
| PDF.js 5.4.624 | Extract selectable text from PDFs in the browser | Apache-2.0; lazy-loaded from jsDelivr |
| Tesseract.js 6.0.1 | Optional OCR for up to two rendered PDF pages | Apache-2.0; language data is downloaded when OCR is first used |
| Fuse.js 7.1.0 | Fuzzy search over curriculum and custom lessons | Apache-2.0 |
| KaTeX 0.16.27 | Render LaTeX in tutor answers | MIT |
| GSAP 3.15.1 | Subtle card entrance motion | GSAP Standard License; free for commercial use |
| Cloudflare AI Gateway | Optional provider routing, caching, analytics and policies | Gateway features depend on Cloudflare plan and provider billing |
| Cloudflare Workers AI | Optional text fallback provider | Free allocation is 10,000 Neurons/day; usage beyond the free allocation requires a paid Workers plan |

Third-party frontend libraries are loaded only when their feature is used. They require an internet connection on first use. The service worker caches the local enhancement script, not third-party model or library assets. If a CDN is unavailable, the original site functions remain available.

## Cloudflare environment variables (Preview only)

Optional AI Gateway settings:
- \`AI_GATEWAY_ROOT\`: \`https://gateway.ai.cloudflare.com/v1/<account-id>/<gateway-id>\` (do not append a provider name).
- \`AI_GATEWAY_TOKEN\`: optional Cloudflare AI Gateway token if the gateway is configured to require one.

The tutor appends \`/google-ai-studio/v1/models/<model>:generateContent\`. The AI review endpoint appends the provider-specific Groq and OpenRouter routes. Existing provider keys remain server-side and continue to be required.

Optional Workers AI text fallback:
- \`CLOUDFLARE_ACCOUNT_ID\`
- \`CLOUDFLARE_API_TOKEN\` (server-side token scoped to Workers AI inference)
- \`WORKERS_AI_MODEL\` (choose an available text-instruct model in the account)

Workers AI fallback is text-only and is attempted only when Gemini is unavailable or rate-limited. It is not used for image requests. No secret belongs in frontend code, repository files, or chat messages.

## Prompt evaluation

\`promptfooconfig.yaml\` contains small educational regression cases for French accounting vocabulary and stock variation. The manual GitHub workflow is intentionally skipped unless \`GEMINI_API_KEY\` is added as a GitHub Actions secret. This is separate from Cloudflare Secrets; no credential is copied automatically. Do not add the secret merely to make the workflow green if the account owner does not want it.

## Reviewed but intentionally not self-hosted

| Tool | Why deferred |
|---|---|
| Langfuse | Requires persistent storage and a separately operated service for self-hosting. Avoid sending student prompts to a third party without a privacy decision. |
| LiteLLM | Requires a persistent proxy service; AI Gateway covers the immediate routing need with less infrastructure. |
| FreeLLMAPI | Requires its own Node/Docker service and persistent SQLite storage. Free source code does not mean free hosting or unlimited provider quotas. |
| Docling | Python/document-processing runtime is heavier than Pages Functions. Consider only if complex table extraction becomes a proven requirement. |

These tools are not installed, deployed, or connected by this change.

## Privacy and limits

- PDF text extraction and OCR run in the student's browser.
- Extracted PDF text is attached to a tutor request only after the student presses the tutor send button.
- Only the first six PDF pages are extracted; the OCR action is limited to the first two pages.
- PDF upload is capped at 6 MB and tutor context is capped to keep requests within the existing API limit.
- OCR may be inaccurate for handwriting, low-resolution scans, or mixed Arabic/French layouts.
- Do not upload personal, financial, or otherwise sensitive documents.
- The browser libraries are fetched from jsDelivr and are not self-hosted in this initial free-first integration.

## Rollout and verification

1. Keep all changes on \`shosho-academy-dev-2026-12-04\`.
2. Verify the static build and existing API contract workflow.
3. Verify on an iPhone: normal tutor request, selectable-text PDF, scanned PDF OCR, Arabic/French fuzzy search, and math answer display.
4. Configure optional Cloudflare Preview secrets only after reviewing the exact variable names above.
5. Do not merge or deploy to production without separate explicit approval.