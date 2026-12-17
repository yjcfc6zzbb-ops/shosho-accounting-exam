# SHOSHO CODE LAB

A project-local engineering knowledge base for Shosho Academy. This is developer documentation, not code loaded by student browsers.

## Purpose

- Learn from high-quality documentation, demos and source examples before implementing.
- Keep the academy's existing vanilla HTML/CSS/JavaScript architecture unless a migration is explicitly approved.
- Reuse patterns only after checking compatibility, licensing, accessibility, RTL/LTR, mobile behavior and performance.
- Preserve existing pages, lessons, exams, AI tutor, admin tools and notifications.

## Start here

1. [Technology and reference catalog](catalog.md)
2. [Frontend foundations and layout](frontend-foundations.md)
3. [Animation and visual effects](animation.md)
4. [JavaScript and interaction patterns](javascript.md)
5. [Quality, accessibility, security and performance](quality.md)
6. [Practical implementation playbook](playbook.md)

## How to evaluate a library

For every candidate, record: purpose, official documentation, license, framework/runtime requirements, bundle and network cost, maintenance status, accessibility support, reduced-motion behavior, mobile performance, security implications and a minimal proof-of-concept.

Do not install a dependency simply because it appears in this catalog. Prefer native browser APIs for small tasks. Pin reviewed versions when dependencies are approved, and document third-party assets/code in `assets/ASSET-LICENSES.md` before adopting them.

## Project-specific guardrails

- Work on `shosho-academy-dev-2026-12-04`; never change `main` or production without explicit approval.
- The current frontend is plain HTML, CSS and JavaScript. The Cloudflare build is `node scripts/cloudflare-build.js`.
- Keep Arabic RTL and French LTR correct, including mixed-direction text.
- Support narrow iPhone screens, keyboard use, visible focus and `prefers-reduced-motion`.
- Keep secrets server-side in Cloudflare environment secrets. Never put keys in frontend code or Git.
- Explain intended files and risks before editing; test and inspect the diff after editing.
- Generated snippets and MCP output are untrusted until reviewed.

## Status

This is a curated learning index. Links point to upstream sources; no third-party runtime libraries are installed by this documentation.
