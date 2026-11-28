# NİYET v0.36 — Complete feature suite
Integrated Expo app: local SQLite, Supabase auth, manual activity sync, daily intentions, five-prayer check-off, dhikr counter, Quran bookmark/read tracking, weekly activity summaries and simple goal preferences.

## Setup
- Copy .env.example to .env and set Supabase project URL + anon/publishable key.
- npm install; npx expo start
- npm test runs pure logic tests.

## Important
No Quran text is bundled. Quran progress is manual (surah/ayah bookmark). Prayer times are not calculated and no notifications are scheduled in this version. Expo build and real credential sync need device verification.
