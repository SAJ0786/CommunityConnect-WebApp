export const ATTENDANCE_CHOICES = [
  { value: 'going', label: 'Going', icon: '👍' },
  { value: 'unsure', label: 'Not sure', icon: '🤔' },
  { value: 'notGoing', label: 'Not going', icon: '👎' },
];
export function attendanceEvent(event) {
  return { kind: event.registrationOnly ? 'registration' : 'ordinary', eventId: event.id };
}
export function attendanceKey(event) {
  const { kind, eventId } = attendanceEvent(event);
  return `${kind}:${eventId}`;
}
export function attendanceClosed(event) {
  return Boolean(event.hidden || event.deleted || event.deletedAt || event.archivedAt || event.active === false
    || event.isActive === false || ['cancelled', 'canceled', 'deleted', 'archived'].includes(event.status)
    || (event.registrationOnly ? event.status !== 'approved' : event.status !== 'active'));
}
