-- Existing feedback stays private. Only new, explicit consent may make it eligible.
alter table public.chp_guest_feedback
  add column publication_consent boolean not null default false,
  add column published_at timestamptz,
  add constraint chp_guest_feedback_publication_requires_consent
    check (published_at is null or publication_consent);

-- Keep RLS and the existing no-browser-access policy. The service role may
-- only update the publication status, not the original consent or message.
grant update (published_at) on public.chp_guest_feedback to service_role;
create index chp_guest_feedback_publication_recent
  on public.chp_guest_feedback (published_at desc, request_id)
  where publication_consent and published_at is not null;
