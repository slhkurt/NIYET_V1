# NİYET v0.29 — Integrated Mobile

Standalone Expo app iteration consolidating auth, SQLite, activity capture and Supabase sync in one folder.

## Setup
1. Copy `.env.example` to `.env` and enter Supabase URL + publishable/anon key.
2. `npm install`
3. `npx expo start`

Android build and live credential sync still need device/environment verification.

## Sync policy
Upload pending local activity first. A pulled cloud row may insert locally or update a local row already marked synced; it never overwrites an unsynced local record.
