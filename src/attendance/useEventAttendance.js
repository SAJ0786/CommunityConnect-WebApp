import { useCallback, useEffect, useRef, useState } from 'react';
import { auth } from '../firebase/firebase.js';
import { ATTENDANCE_ENABLED, attendanceStore } from './attendanceService.mjs';
import { attendanceKey } from './attendanceModel.mjs';

export default function useEventAttendance(event, expanded, profile) {
  const uid = auth.currentUser?.uid || '';
  const key = attendanceKey(event);
  const scope = [profile?.role, profile?.adminCity, profile?.defaultCity,
    event.createdByUserId, event.ownerUid, event.hidden, event.revision, event.status].join('|');
  const detailKey = `${uid}|${key}|${scope}`;
  const epoch = useRef(0);
  const [, update] = useState(0);
  const [detail, setDetail] = useState(null);
  useEffect(() => ATTENDANCE_ENABLED ? attendanceStore.subscribe(uid, () => update(value => value + 1)) : undefined, [uid]);
  const refresh = useCallback(async () => {
    const request = ++epoch.current;
    setDetail({ key: detailKey, loading: true });
    try {
      const result = await attendanceStore.details(uid, { id: event.id, registrationOnly: event.registrationOnly });
      if (epoch.current === request) setDetail({ key: detailKey, result });
    } catch (error) {
      if (epoch.current === request) setDetail({ key: detailKey, error: error.message || 'Could not load attendance.' });
    }
  }, [uid, detailKey, event.id, event.registrationOnly]);
  useEffect(() => {
    if (!ATTENDANCE_ENABLED || !expanded || !uid) return undefined;
    void refresh();
    const foreground = () => {
      epoch.current++;
      setDetail(null);
      if (document.visibilityState === 'visible') void refresh();
    };
    document.addEventListener('visibilitychange', foreground);
    return () => { epoch.current++; document.removeEventListener('visibilitychange', foreground); };
  }, [uid, expanded, refresh]);
  const state = attendanceStore.snapshot(uid);
  return {
    response: state.responses[key]?.response || null,
    busy: Boolean(state.busy[key]), loading: state.loading,
    error: state.problems[key] || state.error,
    detail: expanded && detail?.key === detailKey ? detail : null,
    refresh,
    reload: async () => { attendanceStore.retry(uid); if (expanded) await refresh(); },
    respond: async response => {
      await attendanceStore.respond(uid, event, response);
      if (expanded) await refresh();
    },
  };
}
