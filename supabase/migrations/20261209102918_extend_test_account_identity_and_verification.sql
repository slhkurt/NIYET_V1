alter table public.app_account_pool
  add column if not exists email_provider text,
  add column if not exists mailbox_status text not null default 'unknown',
  add column if not exists mailbox_created_at timestamptz,
  add column if not exists mailbox_verified_at timestamptz,
  add column if not exists google_account_status text not null default 'unknown',
  add column if not exists google_account_verified_at timestamptz,
  add column if not exists is_placeholder boolean not null default false;

alter table public.app_account_pool
  drop constraint if exists app_account_pool_mailbox_status_check;
alter table public.app_account_pool
  add constraint app_account_pool_mailbox_status_check
  check (mailbox_status in ('unknown','not_created','created','verified','invalid'));

alter table public.app_account_pool
  drop constraint if exists app_account_pool_google_account_status_check;
alter table public.app_account_pool
  add constraint app_account_pool_google_account_status_check
  check (google_account_status in ('unknown','not_created','created','verified','invalid'));

update public.app_account_pool
set is_placeholder = true,
    mailbox_status = 'not_created',
    google_account_status = 'not_created'
where email ~* '^app\.account[0-9]{2}@gmail\.com$';

create unique index if not exists app_account_pool_email_lower_uidx
  on public.app_account_pool (lower(email));

comment on column public.app_account_pool.is_placeholder is
  'True when the email is a generated placeholder, not a verified mailbox or Google account.';
comment on column public.app_account_pool.mailbox_status is
  'User-confirmed external mailbox state; this application does not create provider mailboxes.';
comment on column public.app_account_pool.google_account_status is
  'User-confirmed Google Account state; never inferred from email syntax.';
