# Security Policy

## Reporting a vulnerability

Please report suspected security vulnerabilities privately to the repository owner through GitHub's private vulnerability reporting feature, if it is enabled for this repository. Do not publish exploit details in a public issue.

## Never include secrets in reports

Do not submit API keys, passwords, access tokens, session cookies, student records, or other private information in issues, pull requests, screenshots, or logs. Revoke and rotate any credential that may have been exposed.

## Project security boundaries

- API credentials must remain in Cloudflare Pages Secrets and must never be shipped to browser code.
- The admin API must remain pinned to the development branch until a production change is explicitly approved.
- Validate all API input and avoid logging request bodies, credentials, or personal student information.
- Review third-party packages, actions, source code, fonts, and media assets for provenance and license compatibility before adoption.
- Security findings must be verified and tested on the development branch before any production deployment.
