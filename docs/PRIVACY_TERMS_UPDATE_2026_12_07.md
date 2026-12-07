# Privacy and Terms update — 7 December 2026

Status: prepared and checked locally, not published. Candidate document version:
`2026-12-07-community-connect`. This is a wording and publication handoff, not a
claim of legal certification, Meta approval or activated WhatsApp delivery.

## Changes

- Identifies Sajjad Zaheer as the sole trader trading as SIZA Apps.
- Covers Windows alongside web/PWA, Android and iOS; confirms Firebase phone
  sign-in and no Facebook Login for member authentication.
- Describes selected contact numbers, invitation access and attendance data,
  WhatsApp message content/identifiers/status reports and consent/opt-out records.
- Adds WhatsApp/Meta, Microsoft administration records and Expo/EAS to the
  provider disclosures. Australia is not represented as the only processing
  country; provider links describe overseas processing and remote support.
- Makes messaging optional and separates saving an invitee list or accepting
  terms from permission to send messages. Email is the current opt-out route;
  automated STOP handling is explicitly planned and not represented as active.
- Marks invitation-only access and automated API sending as not yet generally
  enabled. Records successful limited template tests without claiming live
  automated invitations or approval of the pending template/review.
- Separates planned ordinary-private-event 90-day cleanup from Registration
  Only answers, messaging/consent records and third-party/exported copies.
- Keeps the existing public, registration, livestreaming, directory, complaints
  and consumer-rights sections. Does not invent a formal authority-request policy.
- Aligns the linked account-deletion page to support@siza.info and includes
  WhatsApp/invitation deletion requests.

## Sources and local copies

Web publication source: `public/privacy.html`, `public/terms.html` and
`public/delete-account.html` in CommunityConnect-WebApp. Matching Markdown
references are in native `docs/legal/` and web `native-app/docs/legal/`.

## Checks

- Existing web suite: 327 passed, zero failures.
- Production Vite bundle: passed, no deployment. Existing module/chunk warnings
  remain; no dependencies changed. Legal URL configuration now targets siza.com.au.
- Six desktop/mobile page checks passed with no horizontal overflow, missing images
  or browser page errors; reviewed screenshots are saved with the local artifacts.
- Native source/UI-binding and release checks passed. The five web profile/consent
  tests passed after updating legal URL configuration. Matching Markdown copies
  were checked for parity.

## Publication and acceptance version

The user selected https://siza.com.au as the first-party website/policy domain,
with support@siza.info unchanged. Native and web legal URL configuration now
targets https://siza.com.au/privacy.html and https://siza.com.au/terms.html in
source. These changes have not been released. Existing acceptance version remains
`2026-09-08-community-connect`; do not treat it as acceptance of this new candidate.

The domain already responds over HTTPS and serves the main SIZA Apps website.
The user confirmed that the app stays on a subdomain: communityconnect.siza.com.au.
That app subdomain is also live and authorised for Firebase phone sign-in; updated
source and policy wording are still not published. The website hosting source
was not found locally, so a separate overlay candidate and link patches were
prepared. See SIZA_DOMAIN_MIGRATION_2026_12_07.md for the cutover evidence and gates.

Publish the reviewed wording at siza.com.au's exact policy/support URLs and align
CommunityConnect aliases and the account-deletion page. Confirm the actual
publication/effective date. Fetch every live URL afterwards to verify the full
revision is available without authentication; a successful home-page response
alone does not verify policy content or the app's authentication/deep links.

Only once publication is coordinated, advance the acceptance version consistently
in native src/config/legal.js, web src/config/legal.mjs, web functions/member-registration.cjs
and any retained native-app mirror. Native backend registration version checks
and account/profile acceptance behaviour must be checked at that release. Do not
make clients record acceptance of a document version while its linked page still
serves an older version. No acceptance/version constants changed in this update. Legal URL constants did change locally; release them only with verified publication.

The WhatsApp first-time recipient consent, STOP webhook, deletion/suppression
lifecycle and delivery/abuse/spending checks remain separate activation gates.

## Remote sync

Both approved origin/main checks failed because command-line GitHub credentials
are unavailable. Local commits must not be described as pushed or synced. Retry
with the existing credential manager after committing and record the outcome.
Never use former-deployer or force-push to work around authentication.

## Reference guidance

- OAIC privacy-policy guidance: https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/more-guidance/guide-to-developing-an-app-privacy-policy
- WhatsApp Business Messaging Policy: https://business.whatsapp.com/policy
- Firebase processing information: https://firebase.google.com/support/privacy
- Google subprocessors: https://cloud.google.com/terms/subprocessors
- WhatsApp Privacy Policy: https://www.whatsapp.com/legal/privacy-policy
