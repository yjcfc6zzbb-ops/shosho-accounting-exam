---
name: review-pr
description: Review a Shosho Academy pull request for correctness, security, accessibility, and regressions.
---

Review the current pull request without changing files.

1. Read `CLAUDE.md`, the PR description, and the full diff.
2. Trace changed functions into their callers and tests.
3. Ask the security-reviewer and frontend-tester subagents to review relevant areas.
4. Check Arabic RTL/French LTR and mobile behavior when UI changes are involved.
5. Identify only actionable findings, ordered by severity, with file and line references.
6. Distinguish verified defects from questions and untested risks.
7. Never merge, push, deploy, or modify production.
