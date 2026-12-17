# Technology and reference catalog

Curated sources to study. Official documentation is preferred over copied snippets. Check current versions and licenses before adoption.

## Core web platform

| Resource | Best for | Official source |
|---|---|---|
| MDN Web Docs | HTML, CSS, JavaScript, DOM, browser APIs | https://developer.mozilla.org/ |
| web.dev | Performance, accessibility, responsive design, modern web practices | https://web.dev/ |
| Can I use | Browser support checks | https://caniuse.com/ |
| W3C WAI | Accessibility standards and patterns | https://www.w3.org/WAI/ |
| WHATWG HTML | HTML living standard | https://html.spec.whatwg.org/ |
| CSS-Tricks Almanac | CSS property explanations and examples | https://css-tricks.com/almanac/ |

## Examples and component discovery

| Resource | Best for | Official source |
|---|---|---|
| CodePen | Inspectable HTML/CSS/JS experiments | https://codepen.io/ |
| freeCodeCamp | Tutorials and practical learning | https://www.freecodecamp.org/ |
| Frontend Mentor | Realistic frontend practice briefs | https://www.frontendmentor.io/ |
| 21st.dev | Discovering component patterns; review generated code | https://21st.dev/ |
| Uiverse | Community UI snippets; verify license and quality per item | https://uiverse.io/ |
| FreeFrontend | Curated frontend snippets and demos; verify original source/license | https://freefrontend.com/ |
| GitHub | Inspect source, releases, issues, licenses and examples | https://github.com/ |

## Motion and interaction

| Resource | Best for | Official source |
|---|---|---|
| GSAP | Timeline-based and advanced web animation | https://gsap.com/docs/ |
| Motion | Declarative UI animation; check framework integration | https://motion.dev/ |
| Lottie | Playing exported vector animations | https://airbnb.io/lottie/ |
| Rive | Interactive vector/state-machine animations | https://rive.app/ |
| Anime.js | JavaScript animation | https://animejs.com/ |
| Web Animations API | Native browser animation primitives | https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API |

## Graphics, media and UI utilities

| Resource | Best for | Official source |
|---|---|---|
| Three.js | WebGL 3D scenes | https://threejs.org/docs/ |
| Swiper | Touch-friendly sliders and carousels | https://swiperjs.com/ |
| PhotoSwipe | Accessible image galleries/lightboxes | https://photoswipe.com/ |
| Lucide | Consistent open-source icon set | https://lucide.dev/ |
| Google Fonts | Web typography | https://fonts.google.com/ |
| Squoosh | Image optimization | https://squoosh.app/ |

## Testing and quality

| Resource | Best for | Official source |
|---|---|---|
| Playwright | Browser automation and end-to-end tests | https://playwright.dev/ |
| axe-core | Automated accessibility checks | https://github.com/dequelabs/axe-core |
| Lighthouse | Performance, accessibility and best-practice audits | https://developer.chrome.com/docs/lighthouse/ |
| Vitest | Unit testing where a JS test setup is appropriate | https://vitest.dev/ |
| ESLint | JavaScript linting | https://eslint.org/ |
| Prettier | Consistent formatting | https://prettier.io/ |

## Project-aware design tools already documented

See [the existing design toolkit guide](../design-toolkit.md) for Hallmark, 21st.dev MCP, Hairline and Meta Astryx. Compatibility matters: Astryx is React 19-oriented, while this repository currently uses vanilla frontend code. Do not migrate frameworks just to use a component library.

## Selection rule

Prefer a native implementation for a small isolated interaction. Consider a library when it materially reduces complexity or improves reliability. Before adoption, inspect the exact package license, release activity, dependency tree, browser support, bundle impact and whether it can work without disrupting the current build.
