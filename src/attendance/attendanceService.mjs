import { EVENT_ATTENDANCE_ENABLED } from '../config/releaseGates.mjs';
import { collection, onSnapshot } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { auth, db, functions } from '../firebase/firebase.js';
import { createAttendanceStore } from './attendanceStore.mjs';

export const ATTENDANCE_ENABLED = EVENT_ATTENDANCE_ENABLED;
export const attendanceStore = createAttendanceStore({
  currentUid: () => auth.currentUser?.uid || '',
  watchOwn: (uid, next, error) => onSnapshot(collection(db, 'eventAttendanceMembers', uid, 'responses'),
    snapshot => next(Object.fromEntries(snapshot.docs.map(doc => [doc.id, doc.data()]))), error),
  read: async data => (await httpsCallable(functions, 'getEventAttendance')(data)).data,
  write: async data => (await httpsCallable(functions, 'setEventAttendance')(data)).data,
  requestId: () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
});
