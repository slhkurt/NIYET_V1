# App QA Orchestrator

A shared, app-independent quality automation layer. NİYET is the first registered app, not the platform's scope.

## Shared services

- `app_registry`: app identity, repository, source path, platform and package metadata.
- `app_account_pool`: private reusable account inventory. It stores account identifiers/status only, never passwords.
- `device_profiles`: device inventory independent of any one app.
- `app_account_assignments`: per-app account/device assignments.
- `qa_test_suites`: reusable app-specific test suite definitions.
- `qa_test_schedules`: app-specific cron and timezone metadata.
- `qa_test_runs` and `qa_test_events`: run history and device-level results.

All control-plane tables are RLS-enabled and restricted to `service_role`. Never place the service-role key in a mobile/web client, commit it, or print it in logs.

## Registering another app

1. Add an app record to `qa-platform/registry.json` with a unique slug, repository, app path, platform, suite and package identifier where applicable.
2. Add the corresponding row to Supabase `app_registry`.
3. Add or reuse entries in `device_profiles`.
4. Create `app_account_assignments` only for accounts that are actually provisioned and authorized for that app.
5. Add a suite in `qa_test_suites` and schedule in `qa_test_schedules`.
6. Add the shared `SUPABASE_SERVICE_ROLE_KEY` as a GitHub Actions secret in that app repository. Do not add it to app build variables.
7. Add a small caller workflow in the app repository:

```yaml
name: Shared App QA
on:
  workflow_dispatch:
  push:
    branches: [main]
jobs:
  android-qa:
    uses: slhkurt/NIYET_V1/.github/workflows/app-qa-reusable.yml@main
    with:
      app_slug: your-app-slug
      app_path: mobile
      package_id: com.example.app
      suite_key: android-smoke
    secrets:
      SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
```

The reusable workflow currently targets Expo-based Android projects. Its caller should include `workflow_dispatch`, push/pull-request triggers and a UTC schedule (for example `30 3 * * 1-5` = 06:30 in Türkiye). Native Android, Flutter, iOS and web adapters can be added without changing the shared database model.

## Reporting

GitHub Actions requires repository secrets:
- `SUPABASE_SERVICE_ROLE_KEY`: service-role key for the QA Supabase project.
- `SUPABASE_URL`: optional; the workflow supplies the current project URL.

The reporting scripts use server-side REST calls and only send run metadata and test outcomes. No passwords, OTPs, access tokens, or account emails are sent to logs or reports.

## Current implementation boundary

The NİYET workflow currently builds its Expo Android app and executes install/launch/process smoke checks on 12 emulator profiles. This does not yet perform authenticated in-app journeys; those require real app accounts and app-specific selectors/test hooks. Other repositories must opt into the reusable workflow before they are included in scheduled runs.
