# Shared Multi-App QA Platform

This repository hosts the shared QA control plane for the user's current apps and future apps. It is deliberately app-independent: app definitions, build adapters, test suites, device profiles, account assignments, schedules and results are data/configuration, not hard-coded to NİYET.

## Currently registered apps

| App | Repository | Build adapter | Android application ID |
|---|---|---|---|
| NİYET | `slhkurt/NIYET_V1` | Expo / React Native | `com.niyet.mobile` |
| EŞİK | `slhkurt/ESIK` | Native Android / Gradle | `com.esik.app` |
| CV Radar | `slhkurt/CVRadar` | Native Android / Gradle | `com.aistudio.cvradar.k7m9xp` |

Only these three apps are currently registered. Future apps are added by configuration; unrelated repositories are not scanned or enrolled automatically.

## Architecture

- `app_registry`: app identity, repository, source path, platform and build metadata.
- `app_account_pool`: reusable account inventory. It stores identifiers/status only, never passwords.
- `device_profiles`: shared device catalog independent of any one app.
- `app_account_assignments`: per-app account/device assignments and external enrollment lifecycle.
- `qa_test_suites`: app-specific test suite definitions.
- `qa_test_schedules`: per-app schedule metadata, using `Europe/Istanbul`.
- `qa_test_runs` and `qa_test_events`: run history and device-level outcomes.
- `qa_run_dashboard`, `qa_account_readiness`, `qa_enrollment_status`: read-only reporting views.

The control-plane tables are RLS-enabled and restricted to `service_role`. Never put the service-role key in a mobile/web client, commit it, or print it in logs.

## Workflows

- `.github/workflows/app-qa-reusable-v2.yml`: reusable Expo and native Android build/test/report workflow.
- `.github/workflows/app-qa-orchestrator.yml`: scheduled multi-app orchestration, manual app selection, and registry-change validation.
- `.github/workflows/qa-run-reconciliation.yml` plus `qa-platform/scripts/reconcile-runs.mjs`: every 30 minutes, reconcile completed/cancelled GitHub Actions runs into Supabase so interrupted runs do not remain stuck as `running`.
- `.github/workflows/niyet-test-manager.yml`: thin NİYET caller; no duplicated build or device matrix logic.
- `ESIK/.github/workflows/shared-app-qa.yml` and `CVRadar/.github/workflows/shared-app-qa.yml`: app-repository callers for push/PR/manual validation.

The central orchestrator runs on weekdays at 06:30 Türkiye time and can be manually run for all apps or one selected app. Each app's 12 Android profiles run with up to three emulator jobs concurrently; the three app workflows may run concurrently. This caps the central matrix at up to nine concurrent emulator jobs across all three apps. App-repository callers run on code pushes, pull requests and manual requests; scheduling is centralized to avoid duplicate nightly runs.

## Saved Supabase dashboard

Open the read-only operational notebook here: [multi_app_qa_dashboard](https://supabase.com/dashboard/project/cjtnmaeogjfnwyhwjprg/explorer/notebook/ce07189a-0ff1-44ae-937a-766261302956). It includes registered apps, recent runs, account readiness, real external enrollment windows and failed device events.

## Adding a future app

1. Add one entry to `qa-platform/registry.json`: unique `slug`, `displayName`, `repository`, `appPath`, `gradleModulePath` and `gradleModuleTaskPath` (for Gradle apps), `platform`, `buildSystem`, `packageId`, `suite`, `suiteConfig`, `deviceProfiles`, `accountAssignments`, and optional `schedule`.
2. Use an existing device profile where possible. Account assignments are app-scoped; do not create accounts or claim enrollment until real accounts exist and are authorized.
3. Add a matrix row to `.github/workflows/app-qa-orchestrator.yml` for scheduled central execution.
4. Add a small caller workflow in the app repository using `slhkurt/NIYET_V1/.github/workflows/app-qa-reusable-v2.yml@main`, passing the repository, ref, app path, package ID and build adapter.
5. Add the `SUPABASE_SERVICE_ROLE_KEY` GitHub Actions secret in that app repository if its own push/PR workflow should report to the central database. Without it, build and device smoke tests still run but central reporting is skipped.
6. Extend the reusable workflow with a new build adapter only when a future app uses a new technology. The registry schema already separates app metadata from the build system.

Example reusable-workflow caller:

```yaml
jobs:
  qa:
    uses: slhkurt/NIYET_V1/.github/workflows/app-qa-reusable-v2.yml@main
    with:
      repository_full_name: owner/repository
      repository_ref: ${{ github.sha }}
      app_slug: unique-app-slug
      app_path: .
      package_id: com.example.app
      build_system: gradle
      gradle_version: "8.13"
      suite_key: android-smoke
    secrets:
      SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
```

## Current test boundary

The Android device suite currently checks APK installation, launcher startup, process survival, package metadata and captures logcat diagnostics on failure. The 12-device matrix currently uses Android API 30–35; API 29 was removed after the hosted emulator failed to boot reliably. Native Android projects also run their Gradle unit-test task. Per-app Gradle module paths are configurable (including nested Android modules); CV Radar's missing Google client string is supplied only as an empty QA build resource when the real Firebase config is absent, so no production credentials are fabricated. The current emulator flow is an install/launch smoke test, not a fully authenticated end-to-end user journey.

The 12 account email strings in `app_account_pool` are placeholders only. They are not created Gmail accounts. Supabase Auth users, Google Play closed-test participants, passwords, OTPs and app login credentials are not fabricated or stored in this platform. The 14-day enrollment window is calculated only from an actual recorded join timestamp; it does not simulate Play Console participation.

## Security and reporting

GitHub Actions uses `SUPABASE_SERVICE_ROLE_KEY` only in hosted workflow jobs. The key is never passed into an APK or app build. The reporting scripts send run metadata and outcomes only; they do not send passwords, OTPs, access tokens or account emails to test logs.

Supabase reporting:
- `qa_test_runs` stores app slug, suite, workflow run ID, commit and summary.
- `qa_test_events` stores device, API level, smoke-test status and explicit `authenticated: false` metadata.
- The external enrollment fields are tracked per app/account assignment and require a real join date.

## Manual operation

Open GitHub Actions in `slhkurt/NIYET_V1`, select **Multi-App QA Orchestrator**, then run it with:
- `all` to test all registered apps, or
- `niyet`, `esik`, or `cvradar` to test one app.

Build artifacts and per-device diagnostics are retained for 14 days.


## QA account manager

The authenticated account-management UI is published at:

- `https://slhkurt.github.io/NIYET_V1/qa-manager/`
- Source: `docs/pages/qa-manager/index.html`
- Backend: Supabase Edge Function `qa-account-manager` (JWT required; admin email allowlist: `salih.kurt.1511@gmail.com`).
- Schema extension: `supabase/migrations/20261209102918_extend_test_account_identity_and_verification.sql`.

The dashboard uses Supabase email magic-link authentication and calls the Edge Function; the service-role key remains server-side. It manages the existing 12 account records and 36 per-app assignments. It tracks mailbox and Google Account verification separately and records actual Play Console enrollment status/date per app. It never creates external mailboxes or Google Accounts, never stores passwords/OTPs, and never treats placeholder email strings as testers. The 14-day period is based on the actual `external_enrollment_joined_at` timestamp.

Admin access is restricted server-side to the configured owner email. Change the allowlist in both the Edge Function and dashboard login constant only when the account owner changes.
