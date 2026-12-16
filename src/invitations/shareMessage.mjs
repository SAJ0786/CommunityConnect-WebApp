const clean = value => String(value || '').replace(/[*_~`]/g, '').replace(/\s+/g, ' ').trim();
function dateLabel(value) {
  const raw = clean(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const date = new Date(raw + 'T12:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== raw) return raw;
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${days[date.getUTCDay()]}, ${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}
function timeLabel(value) {
  const raw = clean(value), match = /^(\d{2}):(\d{2})$/.exec(raw);
  if (!match || Number(match[1]) > 23 || Number(match[2]) > 59) return raw;
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? 'am' : 'pm'}`;
}
// Share plain text with WhatsApp's bold-label syntax. Keep the complete link on
// its own final line so it remains clickable in WhatsApp, SMS and email.
export function invitationShareMessage(event, url) {
  const time = timeLabel(event.startTime) + (event.endTime ? ' – ' + timeLabel(event.endTime) : '');
  return [
    '*You’re invited!*', '',
    '🎉 *Event:* ' + clean(event.eventTypeDisplay || event.customEventType || event.eventType),
    '👤 *Host:* ' + clean(event.hostName),
    '📅 *Date:* ' + dateLabel(event.eventDate),
    '🕒 *Time:* ' + time, '',
    'Join the guest list and choose optional WhatsApp reminders.',
    'View full event details and manage your RSVP in the app.', '',
    '🔗 *Open your invitation:*', String(url || '').trim()
  ].join('\n');
}
