# Invitation message formatting and shorter links — 16 December 2026

The generated personal invitation now has a bold heading and separate Event, Host, Date and Time lines with icons. Dates use weekday/month names, times use 12-hour notation, and the complete clickable link is alone on the final line. The same formatter covers native post-save sharing, native Manage sharing and web sharing/clipboard fallback. No venue, private notes or guest contact list is included. SMS/email may display WhatsApp asterisks as plain text.

New links retain the existing communityconnect.siza.com.au/app universal-link route and use s. followed by a full 256-bit reference instead of including the 64-character event ID. This removes 63 characters for current event IDs without reducing reference strength. The reference resolves through a server-only lookup protected by the existing recursive Firestore denial rules. Old signed links still work. Hidden/deleted/expired events and inactive hosts remain unavailable, and SMS verification, consent and RSVP rules are unchanged. Cleanup deletes the link lookup with its event.

Deployment order: link consumers and cleanup first; the link generator last, so no new link is issued before all consumers support it. WhatsApp outbound flags remain off. No real SMS, WhatsApp messages or production test records are created by verification.

Validation and deployment evidence are recorded below after completion. The native change targets the existing Android and iPhone testing OTA runtimes; this is not a new store binary or production-channel release.
