# Quality, accessibility, security and performance

## Accessibility

- Follow WCAG guidance: https://www.w3.org/WAI/standards-guidelines/wcag/
- Use semantic HTML and meaningful accessible names.
- Ensure all functionality works with keyboard only.
- Keep focus visible and focus order logical.
- Label inputs and announce important dynamic status changes.
- Maintain sufficient text and control contrast.
- Do not rely on color alone.
- Respect reduced-motion preferences.
- Test Arabic RTL and French LTR with screen readers where practical.

## Performance

- Measure before optimizing.
- Use Lighthouse: https://developer.chrome.com/docs/lighthouse/
- Avoid shipping large libraries for tiny effects.
- Lazy-load non-critical media.
- Optimize images and fonts.
- Avoid long main-thread tasks and unnecessary DOM work.
- For canvas/WebGL, cap pixel ratio and pause work when not visible.
- Check Core Web Vitals and test on constrained mobile networks/devices.

## Security

- Keep secrets in server-side Cloudflare environment variables.
- Never commit API keys, passwords, tokens, cookies or personal data.
- Validate and authorize every privileged server request.
- Treat uploaded content, AI output, external snippets and MCP results as untrusted.
- Avoid unsafe DOM sinks and untrusted HTML.
- Review dependencies, release history, licenses and supply-chain risks.
- Follow the repository's SECURITY.md and existing API protections.

## Test stack already present in the repository

Inspect and use the existing workflows rather than introducing duplicate tooling:
- `.github/workflows/cloudflare-preview-check.yml`
- `.github/workflows/mobile-browser-check.yml`
- `.github/workflows/accessibility-audit.yml`
- `.github/workflows/lighthouse-performance.yml`
- `.github/workflows/codeql.yml`
- `.github/workflows/workflow-security.yml`

A passing workflow proves only the assertions it actually executes. Do not claim that a full manual visual review or secrets-backed integration passed unless it was run.

## Before a change is complete

1. Run relevant syntax and build checks.
2. Run targeted browser/API tests.
3. Review the diff for unrelated changes and secrets.
4. Check mobile layout and RTL/LTR.
5. Record actual results and unresolved limitations.
