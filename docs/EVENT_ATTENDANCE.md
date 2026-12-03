# Event attendance candidate

Authorised for deployment on 4 December 2026 with the new native testing release.
Enabled by `VITE_EVENT_ATTENDANCE_ENABLED=true`; disabled in read-only previews.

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
privacy and validation contract. Native builds are destined for TestFlight and
Google Play internal testing; public store release remains a separate step.
