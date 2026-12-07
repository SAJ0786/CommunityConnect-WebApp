import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { transformSync } from 'esbuild';
import { canonicalCalendarFeed } from '../src/utils/calendarUrls.mjs';
import { eventShareLink, parseEventShareLink } from '../src/utils/eventLinks.mjs';
const origin = 'https://communityconnect.siza.com.au';
const secret = 'A'.repeat(43);
function fixture(cached, response) {
  const auth = { currentUser: { uid: 'member', isAnonymous: false } };
  const calls = [], saved = [];
  const mocks = {
    '../utils/calendarUrls.mjs': { canonicalCalendarFeed },
    'firebase/functions': { getFunctions: () => ({}), httpsCallable: (_functions, name) => async () => { calls.push(name); return { data: { url: response } }; } },
    'firebase/app': { getApp: () => ({}) }, '../firebase/firebase': { auth },
  };
  const module = { exports: {} };
  const { code } = transformSync(fs.readFileSync(new URL('../src/services/calendarService.js', import.meta.url), 'utf8'), { format: 'cjs' });
  vm.runInNewContext(code, { module, exports: module.exports, URL,
    localStorage: { getItem: () => cached, setItem: (...args) => saved.push(args) },
    require: name => { if (!(name in mocks)) throw Error('Unexpected import: ' + name); return mocks[name]; },
  });
  return { api: module.exports, auth, calls, saved };
}
test('event shares target the new app domain and keep historical links usable', () => {
  assert.equal(eventShareLink({ id: 'event-123' }), `${origin}/?event=event-123`);
  for (const host of ['communityconnect.siza.com.au', 'communityconnect.siza.info', 'communityevents.siza.info']) {
    assert.deepEqual(parseEventShareLink(`https://${host}/?registration=event-123`), { id: 'event-123', registrationOnly: true });
  }
  assert.equal(parseEventShareLink('https://siza.com.au/?event=event-123'), null);
  assert.equal(parseEventShareLink('https://communityconnect.siza.com.au.attacker.test/?event=event-123'), null);
});
test('existing browser calendar subscriptions reuse their token across the domain cutover', async () => {
  for (const host of ['communityconnect.siza.com.au', 'communityconnect.siza.info', 'communityevents.siza.info']) {
    const f = fixture(`https://${host}/cal?s=${secret}`);
    assert.equal(await f.api.getCalendarFeed('member'), `${origin}/cal?s=${secret}`);
    assert.equal(f.calls.length, 0);
  }
});
test('old backend feed responses become new-domain links without altering token or storage scope', async () => {
  const f = fixture(null, `https://communityevents.siza.info/cal?s=${secret}`);
  assert.equal(await f.api.getCalendarFeed('member'), `${origin}/cal?s=${secret}`);
  assert.equal(f.saved[0][0], 'community-connect-secure-calendar/member');
  assert.equal(f.saved[0][1], `${origin}/cal?s=${secret}`);
  assert.equal(f.calls.length, 1);
});
test('external feeds, extra parameters and unverified accounts cannot pass calendar migration', async () => {
  for (const value of [`https://attacker.test/cal?s=${secret}`, `${origin}/cal?s=${secret}&s=${secret}`, `${origin}:444/cal?s=${secret}`, `${origin}/cal?s=${secret}#fragment`, `https://name@communityconnect.siza.com.au/cal?s=${secret}`]) {
    const f = fixture(null, value);
    await assert.rejects(f.api.getCalendarFeed('member'), /could not be created/);
    assert.equal(f.saved.length, 0);
  }
  const f = fixture(`${origin}/cal?s=${secret}`);
  await assert.rejects(f.api.getCalendarFeed('other-member'), /Sign in/);
  f.auth.currentUser.isAnonymous = true;
  await assert.rejects(f.api.getCalendarFeed('member'), /Sign in/);
  assert.equal(f.calls.length, 0);
});
