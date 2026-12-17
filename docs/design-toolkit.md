# SHOSHO ACADEMY — optional design toolkit

These tools are for the development workflow only. They are not loaded by students'
browsers and are not part of the Cloudflare Pages runtime bundle.

## 1. Hallmark — design skill

Hallmark is an MIT-licensed design skill for Codex, Claude Code, Cursor and other
supported coding agents. It provides design direction, accessibility and responsive
layout guardrails, plus optional visual linting.

Install it locally from the repository root:

```bash
bash scripts/setup-design-tools.sh
```

The installer uses the upstream Skills CLI to install `nutlope/hallmark` for Codex.
After installation, reload the coding agent and invoke `$hallmark` when explicitly
asked to use it. Do not run a full redesign against existing Shosho pages unless the
user explicitly requests that; preserve existing content, exam behavior and wiring.

Upstream: https://github.com/nutlope/hallmark
License: MIT. Hallmark's own scripts may need Node.js 18+; browser-rendered linting
also needs its documented browser prerequisites.

## 2. 21st.dev MCP — component discovery

The root `.mcp.json` declares the official remote MCP endpoint:

`https://21st.dev/api/mcp`

On first connection, the client should prompt for 21st.dev OAuth. No API key is
stored in this repository. If the chosen client cannot complete OAuth, use the
official setup instructions at https://github.com/21st-dev/magic-mcp/blob/main/llms-install.md
and keep any API key in the local client secret store, never in Git.

Use search/retrieval to inspect components first. Generated component code is a
starting point: adapt it to our existing plain HTML/CSS/JavaScript architecture,
Arabic RTL/French LTR behavior, keyboard access, reduced motion and mobile layouts.
Do not add a framework or copy a component into production without reviewing its
license, dependencies, accessibility and bundle impact.

## 3. Hairline — optional interactive SVG figures

Hairline is an MIT-licensed package of lightweight pointer-responsive SVG figures.
It supports vanilla DOM usage as well as React.

Upstream: https://github.com/lucasmarkes/hairline
Docs: https://hairline.lucasmarkes.com/docs
Package: `@lucasmarkes/hairline`

This repository currently has no package.json or frontend bundler. Therefore Hairline
is documented as an optional enhancement, not injected through an unpinned CDN or
added to the student-facing pages automatically. When a suitable decorative section
is selected, first establish a reviewed package/build path or use a self-contained,
license-compliant SVG implementation. Any visual use must be decorative, lazy where
possible, and have a static fallback; never make core navigation or learning content
depend on pointer movement.

## 4. Meta Astryx — component system reference

Astryx is an MIT-licensed design system with 150+ components, but its current package
targets React 19+ and uses StyleX. The academy frontend is currently plain HTML, CSS
and JavaScript with a static Cloudflare build.

Upstream: https://github.com/meta/astryx
Docs: https://astryx.atmeta.com/

Do not install Astryx into this repository as a runtime dependency until the project
has an approved React 19 migration. For now, use its public component documentation
as a design/accessibility reference and reimplement only suitable patterns in the
existing stack. No React migration is implied by this toolkit setup.

## Safety and project boundaries

- All of this is optional developer tooling; none of it changes Cloudflare runtime
  secrets, hosting, DNS or production.
- Keep all code changes on `shosho-academy-dev-2026-12-04`.
- Never paste provider tokens into committed files, browser code, issues or logs.
- Treat MCP output and generated code as untrusted until reviewed.
- Record third-party code/assets and their exact licenses in `assets/ASSET-LICENSES.md`
  before adopting them.
- Preserve the academy's existing design identity and behavior; use these tools to
  improve quality, not to redesign unrelated pages.

## SHOSHO CODE LAB

The broader project-local learning library is in [`docs/code-lab/`](code-lab/README.md). It catalogs trusted upstream references for frontend foundations, animations, JavaScript, 3D, UI components, testing, accessibility, security and performance. It is documentation only; adding a reference does not install or load that library in the student-facing site.
