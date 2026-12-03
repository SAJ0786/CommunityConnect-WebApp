# Event attendance candidate

Prepared for the held next release; not deployed. Default off via
`VITE_EVENT_ATTENDANCE_ENABLED=true`; also disabled in read-only previews.

Guests and signed-in users can choose Going, Not sure, Not going or Clear response
on collapsed event cards. Opened cards show their selected icon. Only organisers
and server-authorised admins receive totals. Registration-only Going is intent
and never creates a booking; the viewer is prompted to complete registration.

Guests use the existing anonymous Firebase session, without collecting contact
details or creating a member profile. Each browser/app identity counts once per
occurrence; another device or identity may count again. Totals represent responses,
not verified people or group sizes. Names are not disclosed.

Private counters and own-response documents are writable only by the backend.
Deploy the rules additions and the canonical native repository's events-email
`getEventAttendance`, `setEventAttendance`, `cleanupAttendanceAccount` functions
before enabling this client. Backend environment flag: `EVENT_ATTENDANCE_ENABLED=true`.
See the native repository's `docs/release/EVENT_ATTENDANCE.md` for the full release,
privacy and validation contract. No builds, deployment or OTA are authorised by
this source change; the release remains held.
