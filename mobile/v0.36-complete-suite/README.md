# NİYET v0.42 — Namaz Takvimi, Kur’an İlerlemesi ve Kişisel Plan

This integrated Expo app adds online Quran reading, location-based prayer times, local scheduled reminders, a daily personal plan, and optional Supabase cloud sync.

## Release identity
- App version: 0.42.0
- Android version code: 42
- Android application ID: com.niyet.mobile
- Android release format: Android App Bundle (AAB)
- Android source: this Expo project

## Features
- Quran reader with Arabic text and Turkish translation.
- Location-based prayer times and local prayer reminders.
- Daily personal planner with SQLite persistence.
- Prayer calendar/history, completion statistics and streaks.
- Dhikr counter and Quran reading progress.
- Supabase email authentication and per-user cloud state sync.
- SQLite offline storage.

## Setup and checks
1. Use Node.js 20 or later.
2. Install dependencies with `npm install`.
3. Run `npm test`.
4. Run `npx expo install --check`.
5. Start development with `npx expo start`.

## Android release build
The GitHub Actions workflow `.github/workflows/niyet-release-aab.yml` creates a signed release AAB. It requires these repository Actions secrets:
- `ANDROID_KEYSTORE_BASE64`: base64-encoded upload keystore file.
- `ANDROID_KEYSTORE_PASSWORD`: keystore password.
- `ANDROID_KEY_ALIAS`: upload key alias.
- `ANDROID_KEY_PASSWORD`: upload key password.

Never commit the keystore or its passwords. Keep a secure offline backup of the upload keystore. Do not replace an existing upload key for an app already enrolled in Play App Signing without checking the Play Console upload-key registration first.

The workflow uploads `app-release.aab` as a GitHub Actions artifact; it does not publish to Google Play automatically. After a successful build, verify the AAB signature and upload it to the Play Console internal testing track.

## Backend and data
- Supabase provides email authentication, activity events and per-user cloud state.
- The client uses a public publishable/anon key; never embed a Supabase service-role key in the app.
- Row-level security is the authorization boundary and must remain enabled for user-owned tables.
- SQLite stores data locally for offline use.
- Cloud state sync currently uses a timestamp conflict rule; simultaneous multi-device edits are not merged field-by-field. Test with two signed-in devices before relying on sync.

## Service notes and known limitations
- Quran content is fetched on demand from AlQuranCloud; internet access is required.
- Prayer times require foreground location permission and internet. Calculation uses Aladhan method 13; verify local times against the official timetable.
- Notifications are scheduled locally and require device permission.
- AdMob currently uses test ad-unit IDs in development. Live ads remain disabled until consent and Play disclosures are validated.
- AdMob requires a native build; Expo Go is not supported.
- Qibla currently displays a bearing relative to north; a live device-compass arrow is not yet implemented.\n- The dua and story collections are initial curated content, not an exhaustive library.\n- AI religious Q&A and AI music/video generation are not yet implemented; they require server-side provider integrations and credentials.\n- A Web PWA is present under `docs/pages/app`; feature parity with the native app and production deployment verification remain outstanding.\n- Real-device testing of login, cloud sync, location, notifications, Quran content, Qibla, dua favorites and ad consent is still required before production rollout.

## Google Play submission checklist
- [ ] Confirm the upload key in Play Console matches the keystore used by GitHub Actions.
- [ ] Confirm the version code is greater than every version previously uploaded to this Play app.
- [ ] Replace the contact placeholders in `docs/privacy-policy.html` and `docs/support.html` with an actively monitored address.
- [ ] Deploy and verify the public privacy policy and support URLs.
- [ ] Complete Play Console App content, Ads declaration, Data safety, target audience and content rating.
- [ ] Complete AdMob Privacy & Messaging consent setup where applicable.
- [ ] Test the signed AAB on an internal testing track before production.

## Legal pages
- Privacy policy draft: `https://github.com/slhkurt/NIYET_V1/blob/main/docs/privacy-policy.html`
- Support page draft: `https://github.com/slhkurt/NIYET_V1/blob/main/docs/support.html`
