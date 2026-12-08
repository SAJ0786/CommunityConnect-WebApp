# Ordinary invitation-only events and host delivery status

Build 18/113 omitted the private-event client flag. The store-testing profile now
enables ordinary invitation-only events; production remains unchanged. The form
shows Public / Invitation only under Personal (individual host). Centre events
remain public. Public events cannot be silently changed into private events.
Registration Only private visibility has an independent flag and remains off
until its separate backend rollout; ordinary testing does not enable it.

Saving a private event stores up to 50 selected AU mobile numbers, never the
device contact names or whole address book. It sends no WhatsApp message. Access
uses the guest's verified phone/account binding; forwarded links grant no access.
Only selected contact phone numbers leave the phone. No private poster upload is
performed by the ordinary private-event save branch.

The host's event card shows WhatsApp delivery per saved number, separately from
Going / Not going responses. Only the owner can read the list. The app refreshes
status every 30 seconds while the host's detail is active; it does not replace
unsaved invitee selections. Accepted/sent never imply delivered; missing read
receipts display Not reported, never Unread. A read callback implies delivery.
Manual shares through WhatsApp cannot be correlated by this API-only view.

Storage/access/status callables and cleanup use App Check and a stable
PRIVATE_EVENT_PHONE_KEY in Secret Manager. No WhatsApp sender, worker or webhook
is exported by this rollout. Delivery callbacks remain dependent on the later
Meta configuration, WABA/template confirmation and webhook activation.

Live rules required two targeted create/update guards on /events so confidential
records cannot be placed in the public collection. Missing visibility on legacy
public clients remains accepted. The base live rules were retained otherwise.
Rollback ruleset: projects/community-event-8b639/rulesets/8dd26e1f-17db-44a8-8be3-e269ac537d1b.
Published ruleset: projects/community-event-8b639/rulesets/c66b899b-3cc5-418c-b06f-59df5b4b1ff6.

Checks: 65 private/access/consent/status/rollout tests passed; the overlay passed
the real demo Firestore emulator scenario before publication. Source/UI and
release configuration checks also passed. Actual phone acceptance follows the
new signed test uploads; old build 18/113 will not gain the form option.

Protocol references:
- https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages
- https://docs.aws.amazon.com/social-messaging/latest/userguide/managing-event-destinations-status.html

Deployment verification confirmed all eight ordinary endpoints/jobs ACTIVE with
the private flag and secret bound. All seven callable probes without Auth/App
Check returned 401. These probes wrote no production data. Source commit used
for binaries: 4b4c7d8dbb11ae7e01c0ba01c79b7678dd027f6f.

| Platform | Version/build | EAS build |
|---|---|---|
| iPhone | 2.1.2 / 19 | e1fdb942-36a1-44c2-8458-f5bdd2433dac |
| Android | 2.1.2 / 114 | 0dc587ab-a0d6-42f9-8a79-820542dbe246 |

Compiled EXConstants/app.config must show privateEventsEnabled=true and
privateRegistrationEventsEnabled=false before either binary is submitted.
Audit also verifies production App Check and the bundled delivery-status view.
Store uploads are testing only, with no public release or Meta sending enabled.
Both embedded-config audits passed; Android also passed the bundletool audit.
Both testing submissions finished successfully:
- iPhone/TestFlight: 76cc9a52-7b7e-40e7-8392-dbcea98a96ba.
- Android/Play internal: f990287e-fb2b-4562-98bd-a0563628ad25.
Store processing/tester visibility and actual phone execution remain separate.
The web UI remains off for this feature; only its shared client contract changed.

Deployment/build evidence is in C:/Users/sajja/Documents/Codex/2026-10-18/th/work.
