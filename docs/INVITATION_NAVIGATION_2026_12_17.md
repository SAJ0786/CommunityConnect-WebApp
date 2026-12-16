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
