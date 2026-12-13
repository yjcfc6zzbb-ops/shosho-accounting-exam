# GitHub automation

All automated changes and verification runs are scoped to the development branch unless a workflow explicitly says otherwise. Do not add production secrets or change the production branch as part of routine QA.

## Automated checks

| Workflow | Purpose | Trigger |
| --- | --- | --- |
| Cloudflare Pages preview verification | Function syntax, static build boundaries, and API input/auth contracts | Development branch push |
| Mobile browser verification | iPhone-sized browser flows, 3D scene, curriculum, exam, admin UI, and API checks | Development branch push |
| CodeQL security analysis | Static security analysis for JavaScript/TypeScript | Development branch push and weekly |
| Accessibility audit | axe WCAG 2.0/2.1/2.2 checks on home, exam, and admin pages at mobile/tablet sizes | Development branch push |
| Lighthouse performance audit | Performance, accessibility, SEO, and best-practice measurements | Weekly and manual |
| Dependabot | Weekly GitHub Actions dependency update proposals | Weekly |

## Reading reports

Open the repository's Actions tab, select a workflow run, and download its artifact. Accessibility and Lighthouse reports are retained for 14 days; mobile reports are retained for 7 days.

## Important limits

- The browser workflows target the Cloudflare development preview URL; they must never write to production.
- The Lighthouse workflow uses the recommended preset as a baseline. Review any failure against the generated report before changing thresholds.
- axe critical violations fail the accessibility job. Serious and moderate findings are recorded for review and should be prioritized.
- API contract probes intentionally use invalid or unauthenticated requests. They do not send notifications or modify lesson content.
- AI tutor, AI review, notification delivery, and admin read/write integrations require their own safe runtime test with configured Preview secrets. Never put credentials in workflow YAML or logs.
- External browser tests cannot prove a feature is reliable on every real iPhone model. Confirm major visual changes on a physical device before production approval.
