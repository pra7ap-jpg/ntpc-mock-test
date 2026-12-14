# MockTest Platform - Phase 1

Free mock-test platform for Railway, SSC, Banking, UPSC, State PSC and Police aspirants.
Phase 1 ships with Railway NTPC live (700 questions, Hindi / English / Hinglish,
Easy / Medium / Hard), other categories structured and marked coming soon.
Everything is free for newcomers. No payment features.

This is a separate project. It does not share any platform or resources with
Credwiser or any other project, except the GitHub account and, by decision,
the existing repository below. The Supabase project must be a new, separate one.

## Deployment (same repo, decided 14 Dec 2026)

The platform goes into the SAME GitHub repo **pra7ap-jpg/ntpc-mock-test**,
on the same GitHub Pages URL, replacing the current NTPC app front-end.
No new repo is created.

Deploy steps (only on Bhanu's go-ahead):

1. Push all files in this folder to branch `main` of `pra7ap-jpg/ntpc-mock-test`.
   File layout at repo root: `index.html`, `style.css`, `app.js`, `config.js`,
   `sw.js`, `manifest.webmanifest`, `icon.svg`, `data/questions.json`,
   `README.md`, `supabase-schema.sql`.
2. Push the same files to branch `gh-pages` (GitHub Pages serves this branch).
3. Verify the live URL loads, questions count is 700, and the service worker
   updates. Note: returning visitors have the old app cached; the new service
   worker cache name (`mocktest-v1`) replaces the old shell on next visit.

## Google login + online leaderboard (separate Supabase project)

Guest mode works fully without any setup. To enable Continue with Google,
email magic-link login and the all-India leaderboard:

1. Create a NEW free Supabase project for MockTest only.
   Do not reuse the Credwiser or Image Resizer Supabase projects.
2. In Supabase SQL Editor, run `supabase-schema.sql` from this folder
   (creates `profiles` and `scores` tables with Row Level Security).
3. Google OAuth:
   - Google Cloud Console: create a project, configure the OAuth consent
     screen, create an OAuth 2.0 Client ID (Web application).
   - Authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
   - Supabase Dashboard: Authentication, Providers, Google: enable it and
     paste the Google Client ID and Client Secret there (never in this repo).
   - Supabase Dashboard: Authentication, URL Configuration: add the live
     GitHub Pages URL as Site URL and redirect URL.
4. Put the project URL and anon (public) key into `config.js`:
   `window.MOCKTEST_CONFIG = { supabaseUrl: '...', supabaseAnonKey: '...' }`.
   The anon key is safe in the browser with RLS on. Never commit a
   service-role key.
5. Redeploy both branches and test Google login end to end.

Email magic-link login uses the same Supabase project and works once
`config.js` is filled. Phone OTP is intentionally not included because
every SMS costs money; Google and email login are free.

## Admin panel

Open `#/admin`. Default passcode on a fresh device: `admin123`.
Change it immediately from Admin, Reports tab. The passcode gate protects
this device only; admin edits (question add/edit/delete, CSV upload, custom
tests) are stored in the browser as an overlay on the seed question bank.
Server-side admin with real roles arrives with the Supabase phase.

## Local development

Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`. No build step, no external fonts,
so the first paint is instant even on slow connections.

## Phase roadmap

- Phase 1 (this build): onboarding, Google/guest login, categories,
  full mock / sectional / topic-wise / PYQ pattern / daily quiz, exam
  screen with palette, mark for review, safe fullscreen, tab-switch
  warning, result analysis, leaderboard, history, bookmarks, progress,
  admin panel with CSV upload, PWA offline support.
- Phase 2: SSC/Banking/UPSC/State PSC/Police question banks, live tests
  with all-India rank, daily current affairs, study material, badges.
- Phase 3: SEO landing pages and blog, notifications, AI weak-topic
  recommendations, adaptive tests, Android app.
- Payments stay postponed until Bhanu decides otherwise.
