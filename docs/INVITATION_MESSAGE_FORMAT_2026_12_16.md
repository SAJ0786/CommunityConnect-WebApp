# Invitation message formatting and shorter links — 16 December 2026

The generated personal invitation now has a bold heading and separate Event, Host, Date and Time lines with icons. Dates use weekday/month names, times use 12-hour notation, and the complete clickable link is alone on the final line. The same formatter covers native post-save sharing, native Manage sharing and web sharing/clipboard fallback. No venue, private notes or guest contact list is included. SMS/email may display WhatsApp asterisks as plain text.

New links retain the existing communityconnect.siza.com.au/app universal-link route and use s. followed by a full 256-bit reference instead of including the 64-character event ID. This removes 63 characters for current event IDs without reducing reference strength. The reference resolves through a server-only lookup protected by the existing recursive Firestore denial rules. Old signed links still work. Hidden/deleted/expired events and inactive hosts remain unavailable, and SMS verification, consent and RSVP rules are unchanged. Cleanup deletes the link lookup with its event.

Deployment order: link consumers and cleanup first; the link generator last, so no new link is issued before all consumers support it. WhatsApp outbound flags remain off. No real SMS, WhatsApp messages or production test records are created by verification.

Validation and deployment evidence are recorded below after completion. The native change targets the existing Android and iPhone testing OTA runtimes; this is not a new store binary or production-channel release.

## Validation
- 98 native/backend invitation tests and all 335 web tests passed; native source/release checks and web production build passed.
- Real Firestore emulator verified concurrent stable short-link creation, 12 concurrent joins yielding one guest/Going count, direct-read denial for hosts/guests/admins, old signed links, consent/Not going preservation, and short-reference cleanup. No production records or messages created.
- Native share action at 320/390/768px and browser share action at 320/390/1024px verified the actual outgoing message has bold labels and a link on its own line. Formatter date/time and native/web parity checks passed.
- Browser QA now uses a separate cache directory to avoid interference with the native preview's dependency cache. This does not change the deployed app.
- Both OTA fingerprints match existing testing runtimes. Served manifests and launch-asset hashes verified, with the new message labels found in the real Android/iPhone bundles.
- Six backend functions deployed in consumer-before-generator order. Web release assets verified byte-for-byte on the canonical app domain (16 files/routes).

## Published
Native source: `65cfd6329d2e657e53baf0888dc0a1905b26ebb4`; web source: `2e94aa6d3abdb7dfe6240b5c7eb772b70b835382`. Both pushed to approved origin/main and verified.
- ios testing update `01a27d49-96f6-7f43-bb2c-04c03c133e42`; group `b6209bc6-0b8d-48c0-a8c9-43dac7d0f310`.
- android testing update `01a27d49-96f6-7e9e-b550-c7b7e104bb76`; group `ee44fcfa-ca4b-451a-a5af-872803337647`.
- Web hosting: `sites/community-event-8b639/versions/c4a32efbc7d6d14e` at `2026-12-16T05:18:31.381Z`. Previous version/rollback: `sites/community-event-8b639/versions/ab5ab0704760b2dc`.
- All six updated functions ACTIVE; unauthenticated link generation returns 401, unknown short references return 404. Private events enabled and WhatsApp sending disabled. No enforcement or consent checks were relaxed.
- OTA configuration restored to the original checked-in EAS file after publication. Physical-device sharing remains a user acceptance check; no new binary required.

Open the testing app online for about 30 seconds, fully close/reopen, and generate a fresh invitation message. Refresh the web app before sharing there. Existing copied messages retain their original text; existing long links continue working. Full verification artifacts are in `C:/Users/sajja/Documents/Codex/2026-10-18/th/work/invitation-format-*`.
