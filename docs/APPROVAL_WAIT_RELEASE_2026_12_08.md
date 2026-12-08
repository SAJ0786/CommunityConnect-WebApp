# Approval-wait release checkpoint — 8 December 2026

Later update: ordinary invitation-only events are now enabled in native testing
builds 19/114 with deployed secure endpoints. See
[the private invitation rollout](PRIVATE_INVITATIONS_TESTING.md); it supersedes
the earlier private-feature gates/build numbers recorded below. WhatsApp sending
and Registration Only private visibility remain off.

User authorised tasks 1–5, policy publication first. User handles Git access (6).
Automated WhatsApp sending remains disabled. Meta App Review/template approval
is not confirmed. No public store release was made.

## 1. Policies and domain — published and verified

Website/policies: https://siza.com.au; app: https://communityconnect.siza.com.au.
Support: support@siza.info. Legal revision: 2026-12-08-community-connect.
Root Hosting site siza-apps-website: version 6d19a46e1e14ed6f, rollback
d537166f803dfc3f. Nine overlays; 42 unrelated file hashes preserved.
Privacy/terms/deletion exact hashes and HTTP 200 verified on both .com.au and
existing siza.info URLs, including plain URLs.
App Hosting site community-event-8b639: version 0e21268bac97d98e, rollback
d634947534910faf. Nine app/assets/routes verified by hash. Live browser checks
passed at 390px and 1280px. Root and app remain separate Hosting projects.

## 2. Registration bridge and signed testing builds

completeMemberRegistration deployed in australia-southeast1. Accepts current or
exact legacy legal revision, records actual consent, preserves newer consent
during older-client completion. Normal profile edits no longer invent consent.
Both signed builds use source commit 5de8248dafa8028f48b928598cad3843f98b7b14.

| Platform | Version/build | EAS build | Testing submission |
|---|---|---|---|
| Android | 2.1.2 / 113 | 8d93305e-0011-48b1-9421-70c3f56fa665 | b9098287-f9c4-4d19-8a4c-86043d830769, Play internal, FINISHED |
| iPhone | 2.1.2 / 18 | 06ee31ac-f0c9-4203-8e02-9054dbe8b0ed | 8eb62606-b505-4055-867d-688b85aeb888, TestFlight, FINISHED |

Store processing/tester visibility is separate from upload success. Both archives
contain current app/root policy URLs, legal revision and unchanged support email.
iOS identity/version checked; Android bundletool audit passed extracted packaging
and React Native/Hermes/C++ ELF checks for all four ABIs.
Startup retains a branded first mandatory check; later foreground checks preserve
the screen. Optional updates use a Home banner. No new forced-version policy or
legacy-runtime OTA was published.

## 3. Private invitation checks — software passed, activation gated

Owner/invitee/stranger access, UID bindings, 50-number cap, forwarded links,
private/public separation, hidden-admin projection, attendance and cleanup tests
passed. Real isolated Firestore emulator scenario passed using the real rules
candidate and concurrent attendance transactions. Use
backend/firebase.private-emulator.json, not the older deny-all fixture.
Private client/backend flags remain off. Contact permissions and private flows
on phones require a controlled tester configuration, backend secret and App Check;
they are not claimed as physically tested.

## 4. WhatsApp preparation — strengthened, not activated

Current notice/evidence/UID, live Admin Auth phone and invitation bindings are
rechecked at queue/send time. STOP persists suppression. Unresolved identities
are quarantined and pause outbound sends. Signed payloads have size/shape bounds.
Status correlation, immutable job IDs and no automatic ambiguous retries remain.
Atomic organiser/global daily message and AUD reservation limits fail closed
without explicit configuration. Real concurrent emulator workers could not exceed
the synthetic one-message/100-minor-unit test budget. Limits are conservative
reservations, not provider billing or a guarantee against misconfigured prices.
Bounded prepared cleanup removes obsolete consent, redacts outbox personal data
after 90 days/account closure, preserves duplicate-suppression tombstones and
marks interrupted sends for review. Registration answers/ACL retention is separate.
These factories/schedulers remain unregistered and no live messages were sent.

Activation still needs Meta/template status, confirmed real WABA association,
actual template parameters/button URL, Secret Manager values, owner-selected
limits/cost ceiling, webhook integration and phone acceptance. Nonmember consent
must be implemented before supporting nonmember automated invitations.
Confirmed production phone ID: 1531507963372981. Never reuse old test sender IDs.

## 5. Manual sharing/reminders — software checks passed

Local share construction works without a Meta token/sender or recipient upload.
Another member's personal-event share omits precise address/phone; brief mode
omits notes/precise contacts. New links use the app subdomain. Calendar migration
preserves secret tokens and rejects foreign hosts.
Mocked iPhone/Android reminders cover replacement, restart persistence, denied
permissions, cancellation, sign-out, prayer/Azaan timezones and failure handling.
Actual native share sheets and OS delivery still need both phones.

## Verification and phone handoff

331 web tests passed. Earlier 89 focused native/backend checks passed; final
70-test focused batch (overlapping earlier tests) passed with new controls.
164-file source/UI and release checks pass. Isolated emulator scenario plus CLI
exit passed after allowing normal local cache access. Archives audited separately.
User has both phones. No Android device is attached via adb. Awaiting confirmation
that Play internal build 113 and TestFlight build 18 are visible.

Upgrade in place first: retain login/profile, check branded launch and Home, open
policies, preview a manual share, schedule a near-term reminder and background
the app. Record upgrade behaviour before any fresh install; retain sign-in access.
Private invitation screens remain gated in these store-testing builds.

Evidence/archives/screenshots/rollback records:
C:/Users/sajja/Documents/Codex/2026-10-18/th/work.
Completed changes remain local Git commits until user restores origin access.
