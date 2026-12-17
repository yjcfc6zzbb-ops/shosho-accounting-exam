# JavaScript and interaction patterns

## Browser fundamentals

Study the DOM, events, modules, promises, async/await, Fetch, URL, FormData, Storage APIs and browser lifecycle through MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript

## Interaction principles

- Use semantic buttons and links.
- Attach event listeners in a predictable initialization path.
- Avoid inline event-handler strings.
- Validate user input at boundaries.
- Handle rejected promises and network failures.
- Provide visible loading, empty, success and error states.
- Prevent duplicate submissions when a request is in flight.
- Keep state changes explicit and avoid hidden global mutable state.

## Storage

Use localStorage only for small, non-sensitive preferences or progress that is intentionally device-local. It is not secure storage and does not synchronize across devices. Handle unavailable storage and malformed JSON safely. Do not store passwords, API keys, access tokens or private credentials in browser storage.

## Network requests

- Use HTTPS.
- Set request timeouts/abort signals where appropriate.
- Check `response.ok`; Fetch does not reject on HTTP 4xx/5xx.
- Validate response shape before rendering.
- Do not expose provider secrets to browser code.
- Avoid rendering untrusted strings with `innerHTML`; prefer `textContent` or safe DOM construction.
- Bound payload size and rate where server endpoints are involved.

## API and server boundary

The project uses Cloudflare Pages Functions under `functions/api/`. Keep provider credentials in Cloudflare environment secrets. Inspect existing endpoint validation and authentication before changing contracts. Never weaken admin authorization to make a UI flow work.

## Study examples before reuse

Use MDN examples and inspect CodePen/GitHub demos, but treat community snippets as untrusted. Check for unsafe HTML injection, eval-like behavior, unexpected external requests, tracking, dependency downloads and license restrictions.
