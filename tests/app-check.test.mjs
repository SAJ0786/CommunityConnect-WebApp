import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');

test('App Check key is public, validated, and defaults to unconfigured', async () => {
  const { APP_CHECK_CONFIGURED, APP_CHECK_SITE_KEY } = await import('../src/config/appCheck.mjs');
  assert.equal(APP_CHECK_CONFIGURED, false);
  assert.equal(APP_CHECK_SITE_KEY, '');
  assert.match(read('../.env.example'), /^VITE_APP_CHECK_RECAPTCHA_V3_SITE_KEY=$/m);
});

test('App Check initialises only with a key and does not gate city management', () => {
  assert.doesNotMatch(read('../src/config/releaseGates.mjs'), /APP_CHECK_CONFIGURED/);
  const firebase = read('../src/firebase/firebase.js');
  assert.match(firebase, /if \(APP_CHECK_CONFIGURED\)[\s\S]*initializeAppCheck/);
  assert.doesNotMatch(firebase, /FIREBASE_APPCHECK_DEBUG_TOKEN/);
});

test('App Check selects the configured provider without accepting malformed keys', async () => {
  const {appCheckConfig} = await import('../src/config/appCheck.mjs');
  const key = 'public_site_key_for_synthetic_test_123';
  assert.deepEqual(appCheckConfig({VITE_APP_CHECK_RECAPTCHA_ENTERPRISE_SITE_KEY:key}), {provider:'enterprise',siteKey:key,configured:true});
  assert.equal(appCheckConfig({VITE_APP_CHECK_RECAPTCHA_V3_SITE_KEY:key}).provider, 'v3');
  assert.equal(appCheckConfig({VITE_APP_CHECK_RECAPTCHA_ENTERPRISE_SITE_KEY:'invalid!',VITE_APP_CHECK_RECAPTCHA_V3_SITE_KEY:key}).configured, false);
});
