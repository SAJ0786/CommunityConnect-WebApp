# Agreed invitation and WhatsApp consent flow

Confirmed by the user on 8 December 2026. These are requirements for the next
update, not a claim that the flow or WhatsApp sending is already deployed.
Updated with the user's later agreement to web guest enrolment and SMS verification.
This supersedes the earlier app-only guest enrolment and host-specific consent plans.
Implementation and testing-channel publication are recorded in
[the release notes](INVITATION_GUEST_JOIN_RELEASE_2026_12_08.md).

## Shared invitation page

- Show brief event details, headed "Invitation for [Event type] from [Host] on
  [Event date and time]".
- Ask "Would you like to be included in the guest list?" Selecting Yes reveals
  the mobile-number input and a separate optional, initially unchecked choice:
  "Send me WhatsApp reminders for this event from Community Connect Australia.
  I can unsubscribe anytime."
- Explain that joining shares the submitted guest details with the host and
  confirms attendance: "Joining adds you as Going. You can change your response
  in the app." Link the privacy notice. WhatsApp permission remains separate.
- Offer "Join guest list & continue to app". Verify the number first when needed,
  persist the guest and any explicit consent, then open the app/download link.
- Show a saved confirmation even if the guest does not proceed to the app.
- Web consent is for reminders for this event, not permission for future invitations.
- Full details and changes to attendance are inside the app. New users
  install/register and then return to the invited event; retain the invitation
  through authentication.
- A webpage visit alone must not create an identified guest or an RSVP.

## SMS verification and later visits

- First-time guests verify their submitted mobile number with an SMS code. No app
  installation or app account is required for web guest enrolment.
- Reuse a valid verified session for the same number in the same browser/device;
  do not ask for another code on every event or later visit.
- A different mobile number or device requires verification. A different browser,
  cleared browser storage, an expired/revoked session or sign-out can also require
  verification; do not promise a permanent verification exemption.
- Use a securely issued server-verifiable session bound to the verified identity,
  not a local "verified" boolean, phone matching, device fingerprint or URL alone.
- A shared/forwarded invitation link does not establish the visitor's number.
- Verification does not itself grant WhatsApp consent. Consent must remain a
  separate explicit action, recorded only after the submitted number is verified.
- Rate-limit SMS requests and code attempts. Never include verification codes,
  session credentials or raw phone numbers in invitation URLs or analytics.

## Explicit app consent and profile preference

- On rollout, present the WhatsApp choice to every user, including existing users.
  The Home screen prompt is the latest agreed placement, rather than requiring
  users to encounter the login screen again after updating.
- Keep this separate from required terms/privacy acceptance, optional and initially
  unchecked when there is no valid recorded consent. Login, event access and RSVP
  must remain available after declining.
- Suggested brief wording: "Send me event invitations and reminders on WhatsApp
  from Community Connect Australia. I can opt out anytime."
- Record the user's explicit action server-side against their verified mobile
  number/current identity, with notice revision, scope, timestamp and source.
  Web guests may have a verified guest identity without an app user ID.
- This is permission to Community Connect Australia for invitations and reminders,
  not a separate permission request for every host or event.
- Add a WhatsApp invitations/reminders preference to Profile alongside the other
  consent settings. Switching it off must revoke permission for future sends.
- Web-only guests must also be able to unsubscribe without registering. A sender
  opt-out/STOP must suppress sending across web and app; do not silently undo it.
- Prior policy acceptance, phone verification, a link visit or RSVP is not consent.
- Present the new notice once per user/relevant notice revision, remembering both
  acceptance and decline. Do not silently enable it for any existing user.

## Invitation entry and guest status

- A signed-in user with valid recorded consent follows the invitation link directly
  to the invited event and is recorded as that event's guest, idempotently.
- A verified web guest is saved even if they never install or log in to the app.
  Set the initial RSVP to "Going" after their explicit guest-list acceptance and
  successful verification. If they later authenticate with the same verified
  number, securely link the existing guest instead of duplicating it; keep the
  verified identity checks and event access controls.
- Do not ask that user for the same permission again. Reuse current consent and
  reflect it in Profile. Re-entry must not duplicate the guest record.
- User's latest rule supersedes the earlier "No response" default: explicit
  acceptance to join the guest list confirms Going. Merely viewing an invitation
  does not confirm attendance. Guests can explicitly change to Not going in the
  app; doing so excludes them from reminders even if WhatsApp consent stays active.
- Apply the Going default only to a newly accepted guest record. Never reset an
  existing Not going/Maybe response to Going on repeat enrolment, login or a visit.
- Enforce one guest record per event and normalized verified mobile number on the
  server, including repeat visits, another verified device, concurrent submissions
  and later app registration. Reuse/update the existing record atomically; do not
  append another guest, increase the guest count or reset their RSVP/reminder
  preference merely because they revisit. The same number can join different events.
- Reopening the page must not reactivate revoked consent or trigger a duplicate
  invitation/reminder. Change preferences only through an explicit guest action.
- Users without current permission may still view/respond in the app; the new
  optional prompt handles their WhatsApp choice.
- Keep event access controls in force when resolving invitation links.

## Reminder eligibility

- Send only to invited guests with current verified identity/phone and active consent.
- Include Going, Maybe and no RSVP; exclude Not going and revoked consent.
- Recheck eligibility at send time, including event cancellation/invitation removal.
- WhatsApp templates, credentials, webhook handling and sending activation still
  require their separate implementation and validation before outbound automation.

