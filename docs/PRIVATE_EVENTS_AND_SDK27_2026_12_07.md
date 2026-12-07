# Private invitation events — web development record

Version 1.0 — 7 December 2026.

Native/web invitation screens now support Personal/Public/Invitation only labels,
50 selected mobile numbers, manual entry or supported contact selection, hosting
and admin entry points, private details, owner additions/publication and responses.
Registration-only events use the same selection model and server invitation ACL.

Confidential ordinary data is isolated from public /events. Both Firestore rule
sets deny direct access to private documents/lists/mobile indexes. Public calendar
feeds, legacy reminders and public streams exclude private registration events.
Canonical private APIs live in native backend/functions-events and
backend/functions-registration. This repository retains web/calendar/stream guards.

VITE_PRIVATE_EVENTS_ENABLED is off. Nothing was deployed and saving lists sends
no messages. Backend/Secret Manager/App Check staging and device acceptance are
required before client activation. Initial private support is single-date;
ordinary private posters, calendar export, public streams and direct host chat
are excluded. Ordinary private events/lists are erased 90 days after the event;
registration invite retention and messaging consent/outbox lifecycle are pending.

Validation: 327 web tests pass; the production bundle builds with the client flag
on. Firestore emulator scenarios against the web rules pass direct-read and
public-write denial, verified access, reassigned-phone denial, concurrent
responses and hidden-admin projection. The CLI reports a teardown error after
the scenario exits with code 0; no production writes or messages occurred.

See native docs/release/PRIVATE_EVENTS_AND_SDK27_2026_12_07.md for the full
backend contracts, successful Xcode 27 simulator/Android 112 build records,
activation order and remaining device/live-delivery acceptance.

Meta business verification is approved. Real sender coexistence/API connection
and Tech Provider/App Review remain pending. Keep the existing phone app account.

GitHub command-line credentials are unavailable and the connector reports 403,
'Your account was suspended'. Local commits are not a verified remote push. The
approved remote remains SAJ0786/CommunityConnect-WebApp; never use former-deployer.
