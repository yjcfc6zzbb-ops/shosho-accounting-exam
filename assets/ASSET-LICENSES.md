# Shosho Academy 3D library assets

- **Sleeping curled domestic cat** — Innerscene, CC0 public-domain dedication. Source: https://www.innerscene.com/tools/library/3d-parts/domestic-cat-curled-asleep-73a8a293
- **Vintage bookshelf with turned legs** — Innerscene, CC0 public-domain dedication. Source: https://www.innerscene.com/tools/library/3d-parts/vintage-bookshelf-with-turned-legs-a374ce3a
- **Antique roll-top desk with pigeonholes** — Innerscene, CC0 public-domain dedication. Source: https://www.innerscene.com/tools/library/3d-parts/antique-roll-top-desk-tambour-open-with-pigeonholes-f21eab49
- **Three.js** — MIT license. Runtime modules are loaded from jsDelivr; no copy is bundled into this repository.
- **Hallmark** — MIT license. Optional developer design skill; installed locally through the upstream Skills CLI, not bundled into the student-facing site. Source: https://github.com/nutlope/hallmark
- **21st.dev MCP** — Remote developer tooling endpoint; no third-party component code or assets are bundled merely by configuring the MCP connection. Source: https://github.com/21st-dev/magic-mcp
- **Hairline** — MIT license. Optional SVG figure package; documented but not yet bundled or loaded by the student-facing site. Source: https://github.com/lucasmarkes/hairline
- **Meta Astryx** — MIT license. Design-system reference only; not installed as a runtime dependency because the current frontend is not React 19. Source: https://github.com/meta/astryx

The three GLB files are requested through an allowlisted Netlify function so the browser does not need cross-origin access to the model host. If the host is temporarily unavailable, the opening scene draws a local procedural sleeping-cat fallback.

- **PDF.js 5.4.624** — Apache-2.0. Lazy-loaded from jsDelivr for local PDF text extraction. Source: https://github.com/mozilla/pdf.js
- **Tesseract.js 6.0.1** — Apache-2.0. Lazy-loaded from jsDelivr for optional browser OCR. Source: https://github.com/naptha/tesseract.js
- **Fuse.js 7.1.0** — Apache-2.0. Lazy-loaded from jsDelivr for fuzzy curriculum search. Source: https://github.com/krisk/Fuse
- **KaTeX 0.16.27** — MIT. Lazy-loaded from jsDelivr to render mathematical notation. Source: https://github.com/KaTeX/KaTeX
- **GSAP 3.15.1** — GSAP Standard License (no-charge license). Lazy-loaded from jsDelivr for subtle UI motion. Source: https://github.com/greensock/GSAP
