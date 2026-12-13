# SHOSHO ACADEMY — Copilot instructions

- Work only on `shosho-academy-dev-2026-12-04`. Never change or merge `main` without explicit approval.
- Read `AGENTS.md` and `README.md` before making changes.
- Preserve the Arabic/French curriculum, exam flow, study tools, admin, notifications, and iPhone layouts.
- Keep Cloudflare Pages Functions in `functions/api/`; shared helpers in `functions/_shared/`; static build behavior in `scripts/cloudflare-build.js`.
- Never commit secrets or expose them in frontend code. Use Cloudflare server-side Secrets.
- Keep admin content writes pinned to the development branch.
- Make small, focused changes. For bugs, add a regression test before fixing where practical.
- Validate input, bound request sizes, handle provider failures/timeouts, and do not expose raw upstream errors.
- Maintain RTL Arabic and LTR French behavior, accessibility, keyboard support, reduced motion, and mobile responsiveness.
- Check third-party licenses before adopting code, packages, fonts, or assets; update `assets/ASSET-LICENSES.md` when needed.
- Before finishing, run relevant Cloudflare build/API checks and mobile browser tests. Report only test results actually observed.
