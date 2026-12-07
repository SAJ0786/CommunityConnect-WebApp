# SIZA domain migration — 7 December 2026

## Confirmed destinations

- SIZA Apps main website, policy, support and user-guide pages: https://siza.com.au
- Community Connect web/PWA: https://communityconnect.siza.com.au
- App download/install link: https://communityconnect.siza.com.au/download
- Event cards: https://communityconnect.siza.com.au/?event=EVENT_ID
- Registration cards: https://communityconnect.siza.com.au/?registration=EVENT_ID
- Secure calendar feeds: https://communityconnect.siza.com.au/cal?s=SECRET
- Support email remains support@siza.info. Email sender domains, Message-ID/CID
  identifiers, Firebase project IDs, store IDs and application package IDs are unchanged.

## Source updates

Native and web outbound links, notification/email layouts, calendar links,
template approval example, public download/open-app pages, canonical/social/SEO
metadata, sitemaps, current guide links and read-only hosting checks use the new
app domain. Legal links already use the root siza.com.au website.

Native iOS associated domains and Android intent filters now include the exact
new app host. Historical event hosts remain accepted for incoming links; they
are not new outbound destinations. Existing download-host aliases still route
incoming traffic to their download page. Old domains must remain available for
previous installations and shared links until a deliberate retirement plan.

Secure calendar clients accept existing old-host cached/server-issued links,
validate the exact host/path/secret and return the same secret on the new host.
They never follow arbitrary provider URLs or create a new token just to migrate.
Already subscribed third-party calendars keep their original URLs; preserve old
feed routes or ask affected subscribers to update their URL explicitly.

The storage CORS candidate is valid JSON with the new origin and the prior
allowed origins. Nothing was applied to the bucket. The historical WebView
wrapper references were aligned, but it was not rebuilt; the primary native
application remains the separate CommunityEvents-Native repository.

Two stale native test assumptions were corrected: public-registration fixtures
now mock disabled invitation controls, and the OTA configuration test expects the
current Expo 57 update package/ReactHost setup. No feature gates were enabled.

## Read-only live evidence

On 7 December 2026, the new app subdomain resolved via CNAME to
community-event-8b639.web.app, returned HTTPS 200, and served application HTML.
Both .well-known association endpoints returned JSON with HTTP 200; the iOS
association includes D36Y75H5BU.info.siza.communityevents and Android identifies
info.siza.communityevents.app. The public
Firebase Auth project configuration listed communityconnect.siza.com.au as an
authorised domain. Root siza.com.au was not an authorised sign-in domain, which
is consistent with its separate website role. No SMS or user sign-in was performed.

The nested download.communityconnect.siza.com.au hostname had no DNS record;
the selected /download route uses the already-live app hostname instead.
These checks do not prove the new source is deployed or validate a physical
device install, real SMS flow, Maps key restrictions or App Check enforcement.

## Validation

- Web: all 331 tests passed, including four domain/calendar migration checks.
- Native: 39 focused checks passed (domain/calendar, email, notification and
  WhatsApp contracts), plus 58 registration/OTA integration checks passed.
- Native source/UI-binding (164 files) and release checks passed.
- Final web production bundle and backend JavaScript syntax checks passed.
- Active runtime source audit found no outbound siza.info web URLs. Email and
  exact legacy input hosts were preserved; document/link/association audit results
  are recorded with local artifacts. No store build or production deployment was
  performed for this URL change.

## SIZA Apps website publication candidate

The main website is not the app's index.html. Public snapshots of its current
index.html, docs/user-guide.html, support.html and script.js were read to prepare
a separate website candidate. Source link-only patches are in docs/site-migration;
their normalized UTF-8 snapshot digests are in the local candidate's upstream-snapshots.json.
Refresh/compare the originals before applying patches if the live site changes.

The candidate also contains the revised privacy, terms and deletion pages, with
cc-legal.css, cc-legal-tokens.css and cc-legal-logo.png so existing site assets do
not need to be overwritten. Keep the current website's other assets and pages.
This is an overlay candidate, NOT a complete Firebase Hosting directory: deploying
the folder by itself would omit the existing website's assets. Locate the actual
root website source and merge the overlay before any publication.

## Release gates and remaining external actions

1. Publish the reviewed policies and SIZA website link patches at siza.com.au,
   preserving the website. Confirm the revision's actual publication date.
2. Publish the Community Connect candidate to the hosting site already bound to
   communityconnect.siza.com.au. Include /download, /cal rewrites and .well-known
   files. Existing Git instruction does not grant deployment/store authority.
3. Release the matching backend email/calendar changes and reviewed CORS candidate
   in a coordinated cutover. Keep old calendar endpoints serving previous tokens.
4. Rebuild native binaries for the new entitlements/intent filters; a JS-only OTA
   does not add associated domains to an existing installed binary. Test new and
   historical links on physical Android/iOS devices and the Microsoft wrapper.
5. Confirm Maps/referrer restrictions, App Check and actual SMS sign-in on the new
   web origin. Public authorised-domain metadata alone is not end-to-end evidence.
6. Update Meta's app-domain, website, policy/deletion and reviewer links where
   editable. Do not silently alter submitted review evidence. The existing Meta
   template's actual URL was not inspected or changed; create/edit and obtain
   approval for a template targeting the new domain before automated delivery.
7. Once policies are live, coordinate the legal acceptance version in all clients
   and registration backends. No acceptance-version constants changed here.

Automated WhatsApp sending remains disabled. This migration neither approves
Meta templates/review nor activates consent, STOP processing or delivery workers.

GitHub checks failed due unavailable command-line credentials. Local commits
must not be described as remote sync. Retry the approved origins without forcing
or using the former-deployer remote. A read-only authenticated Hosting inventory verified community-event-8b639 as
the app target site and recorded its live release for rollback. The root siza.com.au
website was not attached to either Hosting site listed in that project. No DNS,
cloud resources or live settings were changed by this work.
