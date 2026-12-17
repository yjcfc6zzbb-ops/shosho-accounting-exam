# Practical implementation playbook

Use this sequence for future UI and engineering work.

## 1. Understand the request

Identify the exact outcome, reference images/assets, affected page, user-visible behavior and explicit non-goals. If an essential detail is missing, ask one focused question.

## 2. Inspect before editing

- Confirm branch is `shosho-academy-dev-2026-12-04`.
- Read `AGENTS.md`, relevant page files and existing tests.
- Trace existing navigation and event handlers before wiring controls.
- Confirm assets exist and check dimensions/format.
- Identify any library's license, version, dependencies and runtime compatibility.

## 3. Explain the plan

List intended files, what changes in each, what remains untouched, risks and verification steps. Do not make changes before explaining when the user asks for that.

## 4. Implement incrementally

- Keep the smallest coherent diff.
- Preserve the established design and existing behavior.
- Separate structure, visual styles and interaction logic.
- Do not add a framework or dependency without a clear reason.
- Keep secrets out of source control and browser bundles.

## 5. Verify

- Run syntax checks and the Cloudflare build when relevant.
- Run focused tests and repository workflows.
- Compare screenshots at the same viewport when visual fidelity matters.
- Check iPhone width, keyboard access, RTL/LTR and reduced motion.
- Inspect logs and test results; do not infer success from a commit.

## 6. Report

State exact branch, files changed, commit, tests actually run and outcomes, preview URL only if verified, and any remaining manual steps.

## Reusable visual-reference checklist

- Same viewport and device scale?
- Same composition, image crop and focal point?
- Same typography, spacing, colors, shadows and layering?
- Same animation timing and direction?
- No substitute drawing for a supplied image?
- Functional links connect to existing destinations?
- Mobile and reduced-motion behavior preserved?

## Dependency adoption checklist

- Is a native browser feature enough?
- Is the library compatible with the current vanilla build?
- Is the license clear and compatible?
- Is it maintained and versioned?
- What is its compressed bundle/network cost?
- Does it require a build step or external CDN?
- Can it be removed cleanly?
- Does it support keyboard, screen readers, RTL and reduced motion?
