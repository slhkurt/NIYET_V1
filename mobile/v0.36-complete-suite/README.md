# NİYET v0.41 — Namaz Takvimi, Kur’an İlerlemesi ve Kişisel Plan

This integrated Expo app adds online Quran reading, location-based prayer times, local scheduled reminders, and a daily personal plan to the v0.36 suite.

## New features
- **Quran reader:** 114 surah index and on-demand Arabic text + Turkish translation via AlQuranCloud API. Requires internet. Surah number 1–114, previous/next navigation, verse display.
- **Prayer times:** device location permission + Aladhan timings endpoint, calculation method 13 (Turkey/Diyanet setting). Shows İmsak, Öğle, İkindi, Akşam and Yatsı.
- **Daily prayer reminders:** request notification permission and schedule repeating local notifications for displayed prayer times; enable/disable controls. This is device-local scheduling, not push messaging.
- **Personal planner:** add daily intention/task with optional note and 1–180 minute duration, mark done, remove; SQLite persisted for current device.
- **Prayer calendar/history:** month navigation, day selection, per-day 5-prayer completion marks, monthly completed prayer totals and full-prayer day totals; past dates can be reviewed and updated.\n- **Quran progress:** tap a displayed verse to save the reading bookmark (surah + verse); reopening the same surah preserves the saved verse index.\n- **Dashboard:** includes prayer, dhikr, Quran bookmark, daily plan, written daily intentions, last-seven-day activity summary, prayer streak and longest streak.
- **Cloud sync:** on session restore/login, sync runs automatically; Quran progress, dhikr settings/count, prayer checklist, and planner state are stored in `niyet_user_state` with per-user RLS. Manual sync remains available.

## Setup
1. Copy `.env.example` to `.env` and configure Supabase URL + publishable/anon key.
2. `npm install`
3. `npx expo start`
4. `npm test`

## Notes / limitations
- Quran content is fetched on demand; network connection is required. The Turkish translation identifier is `tr.diyanet`. Content provider availability may change.
- Prayer times require foreground location permission and internet. Calculation is configured with Aladhan method 13; verify the local timetable with your preferred official source.
- Notifications require device permission. Scheduled alerts are local repeating notifications; Android/iOS may apply battery/background restrictions.
- Cloud state sync uses a timestamp-based conflict rule; concurrent edits on two devices are not merged field-by-field. Test with two signed-in devices before relying on it.
- Android app export/device run and real API/notification testing still need to be performed in a device/build environment. No APK is included in this PR.


## Monetization roadmap (ad-first, no subscription)
- Core prayer, Quran reading, dhikr and intention features remain free.
- No subscriptions are planned.
- Rewarded ads may unlock optional extras (e.g. extra themes, advanced statistics, khatam planner) for 24 hours, with explicit opt-in and a proposed daily cap of 3.
- Ads are never shown during Quran reading, dhikr sessions, or prayer check-in.
- Small optional one-time support purchases may be considered later.
- Live ads are currently disabled. AdMob app/ad-unit IDs and SDK integration, consent/privacy configuration, and testing are still required before revenue can start.
- See `src/monetization.js` for the initial monetization configuration.
