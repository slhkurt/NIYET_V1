# NİYET

NİYET is a Turkish spiritual habit and daily intention mobile app built with Expo / React Native. It combines prayer tracking, dhikr, Quran reading progress, daily planning, prayer times and optional cloud sync.

## Features
- Redesigned mobile interface with five primary navigation destinations and accessible touch targets
- Source-referenced daily duas and Quranic stories
- Location-based Qibla bearing calculation
- Authenticated AI religious Q&A Edge Function (requires server-side OPENAI_API_KEY)
- AI music/video prompt studio with official Suno and Google Flow handoff
- Daily intention notes and activity log
- Five daily prayer checklist, month calendar, past-day editing, weekly/monthly summaries and streaks
- Dhikr counter with custom label and target
- Quran surah reader with Arabic and Turkish translation, verse bookmark and resume reading
- Location-based prayer time lookup and local prayer reminders
- Daily personal plan with task notes, duration and completion
- Supabase email authentication and user-scoped cloud state sync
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
Deploy `supabase/functions/niyet-assistant` with JWT verification enabled. Set `OPENAI_API_KEY` as a Supabase Edge Function secret (never in the mobile `.env`). The AI Q&A screen requires a signed-in user. Music/video generation currently prepares prompts and opens the official Suno and Google Flow tools; provider-side API generation is not enabled in this release.

## Release
Current development release metadata: `0.43.0` / Android versionCode `43`. The signed AAB workflow remains responsible for applying the existing Play upload keystore.
