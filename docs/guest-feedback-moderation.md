# Guest feedback moderation

Guests can submit feedback privately or explicitly opt in to having their name,
location and message published. The private option remains the default. New
opt-in reviews still require staff approval in `/staff/feedback`; staff can
unpublish without deleting the original submission. Existing submissions remain
private. The homepage features the latest three published reviews alongside the
existing testimonials where space remains; the testimonials page lists the
published reviews with pagination. Guest-submitted reviews do not invent ratings.

## Release order (production approval required)

1. Apply `20270102154543_guest_feedback_publication.sql` to the CHP booking
   database, keeping the existing private table and RLS protections.
2. Deploy the updated `chp-guest-feedback` Edge Function with JWT verification
   enabled. The previous homepage form is compatible with this function and its
   submissions remain private. Check the empty published feed and staff access
   without submitting synthetic feedback to production.
3. Merge the personal-main commit into Foundation and verify the live deployment.
   Do not deploy the website before the matching database/function update because
   the form now sends the consent field. Netlify remains redirect-only.

Local function checks: `node --test supabase/functions/chp-guest-feedback/moderation.test.mjs`.
The test mocks all downstream database calls and never contacts the live project.
