# NİYET v0.27 — Cloud sync hardening

Extends the v0.26 Expo mobile scaffold with two-way activity sync.

- Supabase Auth session check
- Upload unsynced SQLite activity rows to niyet_activity_events
- Mark local rows synced only after upload succeeds
- Pull up to 500 cloud rows and upsert into local SQLite
- UI sync button with completion/error status

Backend project Niyet.V1 is active. Migration niyet_user_data_foundation was applied and verified to create niyet_profiles, niyet_activity_events and niyet_preferences. Expo device/build and real account sync tests still need to be run.


## Run
1. npm install
2. Copy .env.example to .env
3. npx expo start
