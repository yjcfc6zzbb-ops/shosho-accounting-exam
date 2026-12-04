# SHOSHO ACADEMY

Private learning platform for Shosho. Development work is maintained on branch \`shosho-academy-dev-2026-12-04\`; the \`main\` branch remains the existing production baseline.

## Vercel environment variables

Set these in the Vercel project settings before using the server-backed features. Add them to Preview first while testing the development branch.

- \`OPENAI_API_KEY\`: OpenAI API key used only by \`/api/tutor\`. Never put this value in frontend files.
- \`SHOSHO_ADMIN_PASSWORD\`: a strong, unique password for the private content dashboard.
- \`GITHUB_TOKEN\`: a fine-grained GitHub token with **Contents: Read and write** access limited to this repository. It is used only by \`/api/admin\` to store managed lessons and questions on the development branch.

After adding or changing environment variables, redeploy the Vercel Preview deployment for the development branch.

## Current platform capabilities

- Subject curriculum hub for the seven approved subjects and Excel Academy.
- Bilingual lesson notes, key terms, examples, and a 30-chapter Arabic study guide for *Candide*.
- SHOSHO GUIDE walkthrough, searchable FAQ, glossary, and persistent help button.
- Local progress tracking, study planner, calendar dates, notes, digital file shelf, focus timer, and personal study board.
- AI study tutor endpoint using Gemini with server-side key handling and image-based exercise explanations (PNG/JPG/WEBP). PDF files can be stored in the local library; PDF-to-AI extraction is not enabled yet.
- Password-protected content dashboard for publishing lessons and multiple-choice questions to the development branch.
- Public student view of published lessons and questions.
- Consent-based NTF notifications for visits, practice answers, exam results, and study activity.

## Storage and privacy

Browser-based notes, tasks, uploaded files (up to 2MB each), progress, mind maps, and personal study board are stored locally in the current browser/device. They do not automatically synchronize across devices. The managed content dashboard stores published lesson and question content in this repository. AI questions are sent to the configured AI provider only after the student submits them; the site does not save the question text.

## Deployment safety

Do not merge this branch into \`main\` until the Preview deployment has been tested on an iPhone and the server environment variables have been configured.
