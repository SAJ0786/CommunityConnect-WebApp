// This acceptance version identifies the existing documents published on
// 8 September 2026. Change it whenever either policy changes so users are
// prompted to accept the correct published version. Publish the matching revision
// at siza.com.au before advancing this version or shipping the domain cutover.
export const LEGAL_DOCUMENT_VERSION = '2026-09-08-community-connect';
export const SUPPORT_EMAIL = 'support@siza.info';
export const SIZA_WEBSITE_URL = 'https://siza.com.au';

// Siza.com.au is the selected home for product documentation. Keeping these
// links in one place prevents Android, iOS and PWA policy links from drifting.
export const LEGAL_URLS = Object.freeze({
  privacy: 'https://siza.com.au/privacy.html?source=native',
  terms: 'https://siza.com.au/terms.html?source=native',
  support: 'https://siza.com.au/support.html?source=native',
  accountDeletion: 'https://siza.com.au/delete-account.html?source=native',
  userGuide: 'https://siza.com.au/docs/user-guide.html?source=native',
});
