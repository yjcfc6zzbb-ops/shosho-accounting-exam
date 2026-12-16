# Contributing to SHOSHO ACADEMY

Thank you for helping improve the bilingual learning platform.

## Before changing code

1. Read `AGENTS.md`, this guide, and the relevant workflow documentation in `.github/workflows/README.md`.
2. Work on `shosho-academy-dev-2026-12-04` unless the owner explicitly authorizes another branch.
3. Identify the affected user flow and add a regression test where practical.
4. Keep changes small and avoid unrelated rewrites.

## Project-specific requirements

- Preserve Arabic right-to-left and French left-to-right layouts.
- Test phone widths, especially 390px, and avoid horizontal overflow.
- Preserve the existing curriculum, exam scoring, progress, admin, tutor, and notification behavior.
- Keep all API credentials in Cloudflare Pages Secrets. Never add secrets to source files or browser code.
- Do not change Cloudflare production settings, DNS, the `main` branch, or production secrets without explicit approval.
- Review licensing and attribution before adding external code, fonts, illustrations, photos, or 3D assets.

## Verification

Run the checks that apply to your change:

- Cloudflare Pages build and API contracts.
- Mobile browser verification.
- axe accessibility audit.
- Lighthouse performance audit (manual or scheduled).
- CodeQL security analysis.

Review the generated GitHub Actions artifacts, not only the green/red status. A green check proves only the assertions in that workflow. AI provider calls, notifications, and admin writes need safe runtime tests after Preview secrets are configured.

## Pull requests

Include the reason for the change, affected screens/APIs, test evidence, and screenshots for visual changes. Complete the repository pull request checklist. Never include student personal data, credentials, or private logs in screenshots or discussions.
