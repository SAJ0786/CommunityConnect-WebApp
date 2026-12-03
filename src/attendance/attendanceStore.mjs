import { attendanceEvent, attendanceKey } from './attendanceModel.mjs';

const empty = () => ({ responses: {}, loading: true, error: '', busy: {}, problems: {} });

// All mounted cards share one listener for the current account's own responses.
// Counts are requested only for opened cards and never stored in public events.
export function createAttendanceStore({ currentUid, watchOwn, read, write, requestId }) {
  const accounts = new Map();
  function notify(account) { for (const listener of account.listeners) listener(); }
  function accountFor(uid) {
    if (!accounts.has(uid)) accounts.set(uid, { state: empty(), listeners: new Set(), stop: null });
    return accounts.get(uid);
  }
  function snapshot(uid) {
    return currentUid() === uid && uid ? accountFor(uid).state : empty();
  }
  function subscribe(uid, listener) {
    if (!uid) return () => {};
    const account = accountFor(uid);
    account.listeners.add(listener);
    if (!account.stop) {
      account.stop = watchOwn(uid, responses => {
        if (currentUid() !== uid) return;
        const merged = { ...responses };
        for (const [key, value] of Object.entries(account.state.responses)) {
          if (!merged[key] || value.revision > merged[key].revision) merged[key] = value;
        }
        account.state = { ...account.state, responses: merged, loading: false, error: '' };
        notify(account);
      }, () => {
        account.state = { ...account.state, loading: false, error: 'Could not load your attendance responses.' };
        notify(account);
      });
    }
    return () => {
      account.listeners.delete(listener);
      if (!account.listeners.size) { account.stop?.(); accounts.delete(uid); }
    };
  }
  function retry(uid) {
    if (!uid || currentUid() !== uid) return;
    const account = accountFor(uid);
    account.stop?.();
    account.stop = null;
    account.state = { ...account.state, loading: true, error: '', problems: {} };
    // Reuse the same subscription path without adding a persistent subscriber.
    const noop = () => {};
    const dispose = subscribe(uid, noop);
    account.listeners.delete(noop);
    notify(account);
    if (!account.listeners.size) dispose();
  }
  async function details(uid, event) {
    if (!uid || currentUid() !== uid) throw Error('Your session changed. Reopen the event.');
    const result = await read(attendanceEvent(event));
    if (currentUid() !== uid) throw Error('Your session changed. Reopen the event.');
    const account = accountFor(uid);
    const key = attendanceKey(event);
    const existing = account.state.responses[key];
    if (!existing || result.revision >= existing.revision) {
      account.state = { ...account.state, responses: { ...account.state.responses,
        [key]: { response: result.response, revision: result.revision } } };
      notify(account);
    }
    return result;
  }
  async function respond(uid, event, response) {
    if (!uid || currentUid() !== uid) throw Error('Open the app as a guest or sign in to respond.');
    const account = accountFor(uid);
    const key = attendanceKey(event);
    if (account.state.busy[key]) return;
    if (account.state.loading || account.state.error) throw Error('Reload your attendance response before trying again.');
    const previous = account.state.responses[key];
    account.state = { ...account.state, busy: { ...account.state.busy, [key]: true }, problems: { ...account.state.problems, [key]: '' } };
    notify(account);
    try {
      const result = await write({ ...attendanceEvent(event), response,
        expectedRevision: previous?.revision || 0, requestId: requestId() });
      if (currentUid() !== uid) throw Error('Your session changed. Reopen the event.');
      const latest = account.state.responses[key];
      if (!latest || result.revision >= latest.revision) account.state = { ...account.state,
        responses: { ...account.state.responses, [key]: { response: result.response, revision: result.revision } } };
      return result;
    } catch (error) {
      account.state = { ...account.state, problems: { ...account.state.problems, [key]: error.message || 'Could not save your response. Please retry.' } };
      throw error;
    } finally {
      account.state = { ...account.state, busy: { ...account.state.busy, [key]: false } };
      notify(account);
    }
  }
  return { subscribe, snapshot, details, respond, retry };
}
