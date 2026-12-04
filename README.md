# SHOSHO ACADEMY

Private learning platform for Shosho. Development work is maintained on branch `shosho-academy-dev-2026-12-04`; the `main` branch remains the existing production baseline.

## Netlify deployment

The repository includes `netlify.toml` and Netlify Function adapters in `netlify/functions/`. The existing API implementations remain in `api/` and are reused by the adapters. The redirect configuration maps `/api/tutor`, `/api/notify`, and `/api/admin` to their matching Netlify Functions, so the frontend URLs do not need to change.

Connect the GitHub repository to Netlify and select the branch `shosho-academy-dev-2026-12-04`. The build configuration is already in `netlify.toml`. A small build script copies the public site into `dist/` while excluding server source, private managed content, and deployment configuration from the public deploy.

### Required environment variables

Add these in Netlify Site configuration → Environment variables. Keep every value server-side; never put secrets in frontend files.

- `GEMINI_API_KEY`: Gemini API key used by `/api/tutor`.
- `GEMINI_MODEL` (optional): model name; defaults to `gemini-3.5-flash-lite`.
- `SHOSHO_ADMIN_PASSWORD`: a strong, unique password for the private content dashboard.
- `GITHUB_TOKEN`: a fine-grained GitHub token with **Contents: Read and write** access limited to this repository. It is used only by `/api/admin` to store managed lessons and questions on the development branch.

After adding or changing environment variables, trigger a new Netlify deploy. Test the tutor, notification consent, public custom lessons, and admin save/delete flows before sharing the site.

## Current platform capabilities

- Subject curriculum hub for the seven approved subjects and Excel Academy.
- Bilingual lesson notes, key terms, examples, and a 30-chapter Arabic study guide for *Candide*.
- SHOSHO GUIDE walkthrough, searchable FAQ, glossary, and persistent help button.
- Local progress tracking, study planner, calendar dates, notes, digital file shelf, focus timer, and personal study board.
- AI study tutor endpoint using Gemini with server-side key handling and image-based exercise explanations (PNG/JPG/WEBP). PDF files can be stored in the local library; PDF-to-AI extraction is not enabled yet.
- Password-protected content dashboard for publishing lessons and multiple-choice questions to the development branch.
- Consent-based NTFY notifications for visits, practice answers, exam results, and study activity.

## Storage and privacy

Browser-based notes, tasks, uploaded files, progress, mind maps, and personal study board are stored locally in the current browser/device. They do not automatically synchronize across devices. The managed content dashboard stores published lesson and question content in this repository. AI questions are sent to the configured AI provider only after the student submits them; the site does not save the question text.

## Deployment safety

Do not merge this branch into `main` until the Netlify deployment has been tested on an iPhone and all server environment variables have been configured. Keep the existing Vercel deployment available as a rollback until the Netlify version is verified.
