# NİYET v0.28 — Auth & Sync Hardening

A small Expo mobile entry scaffold for email/password Supabase authentication and manual sync using the v0.27 local SQLite and sync modules.

## Configure
- Copy .env.example to .env and set the Supabase project URL and anon/publishable key.
- Supabase Auth email sign-up/sign-in must be enabled.
- This package references the v0.27 sibling source in the repo; install/run from repo checkout so relative imports resolve.

## Run
npm install
npm run start

## Status
Pure mapping/safety tests are runnable in Node. A real Android/iOS build and account-backed upload/pull still require Expo runtime and credentials; not claimed tested here.
