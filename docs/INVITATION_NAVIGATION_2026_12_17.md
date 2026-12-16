# Private invitation navigation correction — 17 December 2026

Personal invitations now contain exactly two tabs, Invited and Hosting, including for administrator accounts. Invited lists events from other hosts; Hosting lists the signed-in host's events. A hosted card opens that event's invitation controls directly. Back returns to Hosting; changing events means choosing another card from that list. The redundant Manage tab and event dropdown have been removed.

Moderation remains accessible from Admin > Private event review, with no personal invitation tabs. Moderation cards open review details and Back returns to the Admin dashboard. Existing server role/city restrictions and hidden-event handling are retained. This navigation change grants no new permissions and does not change consent, RSVP, message wording or WhatsApp activation.

The server now excludes owned events from the Invited list even when a host joined their own link. Pagination advances over the underlying recipient records, so a page containing only owned events does not prevent a later page of received invitations from loading. Both clients also filter legacy self-hosted list responses.

## Validation
- 100 focused native/backend invitation/access tests passed, including self-enrolment, mixed host/guest lists, admin restrictions and pagination past 25 self-hosted records.
- All 335 web tests passed; native source/release checks and web production build passed.
- Actual native controller/screens checked at 320/390/768px and browser workspace at 320/390/1024px: exactly two personal tabs, guest RSVP, own-event filtering, hosted-card management, Hosting highlight, Back navigation, separate admin review, contact consent review, guest tray and formatted sharing. Synthetic data only; no SMS or WhatsApp messages sent.
- Physical-device acceptance remains a user check. No native SDK/package changes or new app-store binary are required for matching testing runtimes.

Publication identifiers, live verification and rollback details are recorded below after release. WhatsApp outbound sending remains disabled pending Meta/provider completion.

## Published and verified
Native source commit: `3fdacb2c1d482fd379c699cdeb157dce5016288c`; web source commit: `091146d0110a4032bccb4d442d8830d724ecfe54`. Both pushed to approved origin/main and verified before publication.
- ios: testing update `01a280a8-0d27-72e7-828f-464ea0c9b1d9`, group `f80838eb-71ea-4c21-864b-c66a9479fa46`. Runtime matches the installed testing build; served manifest and launch-bundle SHA-256 verified. New navigation text is present and the obsolete event selector is absent.
- android: testing update `01a280a8-0d27-7712-ab81-bedfb37154b2`, group `23530bc2-3df1-4437-a390-1f1b5539ea43`. Runtime matches the installed testing build; served manifest and launch-bundle SHA-256 verified. New navigation text is present and the obsolete event selector is absent.
- Web hosting `sites/community-event-8b639/versions/92b01dcfaf58f095`, released `2026-12-16T21:00:18.970Z`. Canonical domain assets/routes match the tested build (16 exact hashes); signed invitation landing and app handoff remain available. Last verified rollback version: `sites/community-event-8b639/versions/c4a32efbc7d6d14e`.
- `listPrivateEvents` ACTIVE, updated `2026-12-16T21:02:12.340258613Z`. Private events enabled, phone-key secret bound, unauthenticated calls rejected with 401, WhatsApp sending off. Only this backend function was updated.
- Initial Firebase API/service failures were retried successfully; no deployment remains blocked. No app-store binary or public native-channel release was made. EAS configuration restored byte-for-byte after testing OTA publication.
- Previous testing OTA rollback points: iOS `01a27d49-96f6-7f43-bb2c-04c03c133e42`; Android `01a27d49-96f6-7e9e-b550-c7b7e104bb76`.

Open the testing app online for about 30 seconds, fully close/reopen, then check Invited, Hosting > Manage invitation > Back, and Admin > Private event review > Back. Refresh/reopen the web app. Verify on physical Android/iPhone; automated presentation tests do not claim physical-device acceptance. Logs, screenshots, fingerprints and served-asset verification are retained in `C:/Users/sajja/Documents/Codex/2026-10-18/th/work/invitation-tabs-*`.
