# NİYET

NİYET is a Turkish spiritual habit and daily intention mobile app built with Expo / React Native. It combines prayer tracking, dhikr, Quran reading progress, daily planning, prayer times, Qibla direction, a starter Quranic dua/story library and optional cloud sync. An initial responsive PWA web client lives under `docs/pages/app`.

## Features
- Daily intention notes and activity log
- Five daily prayer checklist, month calendar, past-day editing, weekly/monthly summaries and streaks
- Dhikr counter with custom label and target
- Quran surah reader with Arabic and Turkish translation, verse bookmark and resume reading
- Location-based prayer time lookup and local prayer reminders
- Daily personal plan with task notes, duration and completion
- Supabase email authentication and user-scoped cloud state sync
- Authenticated NİYET AI religious Q&A via Supabase Edge Function (requires server-side `OPENAI_API_KEY`)
- Music/video prompt builder with native share and official Suno / Google Flow handoff
- SQLite offline storage

## Mobile app
Source: `mobile/v0.36-complete-suite`

### Setup
1. Install Node.js 20 or later and Android Studio / Android SDK for local Android builds.
2. Copy `.env.example` to `.env` inside the mobile folder.
3. Add the Supabase project URL and publishable (or legacy anon) key. Never add a service-role key to the mobile app.
4. From the mobile folder, run `npm install`.
5. Start development with `npx expo start`.

### Tests
Run the pure logic tests from the mobile folder:
`npm test`

Android CI workflows are under `.github/workflows`. CI results and APK artifacts (when a build completes successfully) are available on the repository Actions page.

## Backend
Supabase provides email authentication, activity event storage and per-user cloud state. Row-level security policies are required to isolate each account's data.

## Data and service notes
- SQLite stores data locally for offline use.
- Quran content and prayer times require internet access.
- Location permission is used only to calculate prayer timings.
- Prayer reminders are scheduled locally on the device.
- Whole-state cloud synchronization currently uses timestamps; simultaneous multi-device edits are not yet merged per field. Back up important data and verify sync behavior before relying on it.
- This repository is under development. A successful CI run, generated APK, and real-device validation are required before calling a build release-ready.

## Links
- [GitHub Actions](https://github.com/slhkurt/NIYET_V1/actions)
- [Supabase project dashboard](https://supabase.com/dashboard/project/cjtnmaeogjfnwyhwjprg)


## Optional AI setup
Deploy `supabase/functions/niyet-assistant` with JWT verification enabled. In Supabase Dashboard → Edge Functions → Secrets, add `OPENAI_API_KEY`. The key must remain server-side and must never be placed in the mobile `.env` or app bundle. Optional model override: `NIYET_AI_MODEL`. AI Q&A is unavailable until this secret is configured.

NİYET Studio currently prepares original music/video prompts and opens the official Suno and Google Flow creation pages. Direct generation, task status, storage and export require separate provider API agreements/credentials and are not represented as active yet.


## AI and Studio integration
The authenticated NİYET AI screen calls `supabase/functions/niyet-assistant` (JWT required). Add `OPENAI_API_KEY` under Supabase Dashboard → Edge Functions → Secrets before using live answers. Never put the provider key in the mobile app. The Studio builds shareable original prompts and opens official Suno / Google Flow pages; direct media generation, provider job tracking and storage require separate provider APIs and credentials.
