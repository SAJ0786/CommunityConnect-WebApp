# Contact-first invitation review and web release — 16 December 2026

## Result
Hosts choose guests from their own phone book and explicitly check only selected Australian mobile numbers. The review separates Ready for automated invitation and Send personally. No global member directory is exposed; contact names remain local. Local 04 numbers, +614 numbers and formatted variants are normalised and deduplicated. Unmatched contacts remain visible without revealing account registration or opt-out reasons.

The Manage invitation tab opens the host invitation tools directly, with an event selector. Admin review remains a separate, restricted route. Event creation preserves the personal-share list and opens Manage; failure after the event is saved cannot create another event on resubmission. Selecting guests adds invitation access, not a Going response.

The web release enables ordinary invitation events at https://communityconnect.siza.com.au, including create, hosted/invited views, Manage, RSVP and signed invitation landing. Browsers supporting Contact Picker can select phone contacts. Other browsers can enter selected numbers or use the native phone app.

Automated WhatsApp sending remains disabled pending Meta/provider completion. Current generated personal invitation wording is unchanged; the proposed reformatted template still needs user approval. Personal shares have no delivery/read confirmation.

## Verification
- Native: 97 focused invitation/access/consent/cleanup tests passed; source and release checks passed.
- Web: all 335 tests passed; production build passed with invitation flag enabled.
- Actual native controller presentation checked at 320/390/768 pixels: contact selection, selected-only lookup, two permission groups, Manage event switching, guest tray and personal sharing.
- Actual browser workspace checked at 320/390/1024 pixels; private-event creation tested for double-submit protection and handoff after invitation failure. All use synthetic data; no messages sent.
- OTA runtime fingerprints match installed testing builds exactly: iOS 573c81d5f3a454b864aa3081a8dce500d4e56374; Android fc827f7d76321e123f9fbdd9a05295fd470007b8. Temporary testing EAS configuration restored after preparation/publication.
- Web App Check repaired: Enterprise provider now matches the existing Cloud score key, with the canonical app subdomain added to its allowed domains. Existing domains, risk threshold and token TTL retained; no server enforcement relaxed.
- Browser attestation diagnostic: canonical origin and key are valid. Automated Edge was rejected with score 0 / UNEXPECTED_ENVIRONMENT, so successful human-browser attestation remains a device acceptance check. No debug bypass or lowered threshold was used.
- Web build guard now rejects invitation releases without a valid public App Check key.

## Device acceptance
Open the testing app online for about 30 seconds, fully close it, then reopen. Test both Android and iPhone: choose two contacts (one current opted-in member, one personal-share contact), check the two groups, save an invitation-only event, open Manage directly, and switch between hosted events. Verify the current user's guest invitation still offers Going/Not going.

On the web app refresh/reopen, sign in using the verified mobile account, then test My invitations, Events I host, private-event creation and Manage. Desktop/Safari can use number entry when browser phone-book selection is unavailable. Confirm a normal browser passes attestation and loads the protected workspace. Physical device/provider acceptance is not claimed by the automated tests.

## Deployment evidence
Release IDs, verified hosted assets and Git sync are recorded below after publication. Web rollback baseline: sites/community-event-8b639/versions/fded7f9d4a452cab (8 December 2026). Previous testing OTAs retained for rollback: iOS 01a27237-5a76-73f6-af7d-30ac4347b768; Android 01a27237-5a76-717c-a9b6-01e6e725b419.
