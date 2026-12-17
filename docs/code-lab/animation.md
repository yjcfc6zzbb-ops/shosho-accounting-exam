# Animation and visual effects

## Choose the simplest suitable tool

| Need | First choice | Consider a library when |
|---|---|---|
| Hover, focus, fades, simple transitions | CSS transitions/animations | Timing across many elements becomes complex |
| Scroll/sequence/timeline choreography | Web Animations API or GSAP | A coordinated timeline materially simplifies the work |
| Vector illustration playback | Lottie or Rive | A designed animation asset already exists |
| Interactive 3D environment | CSS 3D for simple effects; Three.js for real scenes | WebGL is justified by the experience |
| Small interface state transitions | CSS or native JS | A framework-specific app already uses Motion |

## GSAP

Official docs: https://gsap.com/docs/

Study timelines, tweens, ScrollTrigger only when scroll-linked motion is needed, and cleanup/revert patterns. Review plugin licensing and current terms before using any premium plugin. Avoid animating layout-heavy properties when transforms/opacity can achieve the same effect.

## Motion

Official docs: https://motion.dev/

Useful for declarative interface transitions, but check the package's current framework/runtime requirements. Do not introduce a React dependency into this vanilla project just to use a React-only API.

## Lottie and Rive

- Lottie: https://airbnb.io/lottie/
- Rive: https://rive.app/

Check asset licensing, player size, accessibility, fallback behavior and whether animations are interactive or merely decorative. Avoid autoplaying large animations on low-powered phones.

## Three.js

Official docs: https://threejs.org/docs/

Use only when actual 3D adds meaningful value. Provide a static fallback for unsupported WebGL, limit geometry and texture sizes, dispose GPU resources, pause rendering when hidden, and profile on mobile devices.

## Motion quality checklist

- Respect `prefers-reduced-motion`.
- Do not make essential information depend on animation.
- Avoid flashing or rapid high-contrast effects.
- Keep motion subtle and purposeful.
- Avoid continuous expensive rendering when the page is idle.
- Ensure animation does not block scrolling, reading or button use.
- Test on real mobile hardware.

## Shosho visual reference lesson

For a supplied scene image such as `scene.jpg`, use the actual asset as the scene layer. Do not recreate the cat, books or library in CSS. Keep animation layers separate from the source image and preserve the approved composition.
