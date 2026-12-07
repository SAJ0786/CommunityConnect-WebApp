
// These candidate features remain off until separate backend/device release approval.
export const PROMOTION_AUDIENCE_ENABLED = import.meta.env?.VITE_PROMOTION_AUDIENCE_ENABLED === 'true' && import.meta.env?.VITE_READ_ONLY_PREVIEW !== 'true';
export const REGISTRATION_ENABLED = import.meta.env?.VITE_EVENT_REGISTRATION_ENABLED === 'true' && import.meta.env?.VITE_READ_ONLY_PREVIEW !== 'true';
// The ordinary-reminder production flag does not release the candidate registration backend.
export const REGISTRATION_REMINDERS_ENABLED = import.meta.env?.VITE_REGISTRATION_REMINDERS_ENABLED === 'true';
export const REGISTRATION_REMINDER_HOLD = 'Registration reminders are awaiting separate backend activation. No reminder has been scheduled.';
export const CITY_CATALOGUE_ENABLED = import.meta.env?.VITE_DYNAMIC_CITY_CATALOGUE_ENABLED === 'true';
export const CITY_MANAGEMENT_ENABLED = CITY_CATALOGUE_ENABLED && import.meta.env?.VITE_CITY_MANAGEMENT_ENABLED === 'true' && import.meta.env?.VITE_READ_ONLY_PREVIEW !== 'true';

export const EVENT_ATTENDANCE_ENABLED = import.meta.env?.VITE_EVENT_ATTENDANCE_ENABLED === 'true' && import.meta.env?.VITE_READ_ONLY_PREVIEW !== 'true';

export const PRIVATE_EVENTS_ENABLED = import.meta.env?.VITE_PRIVATE_EVENTS_ENABLED === 'true' && import.meta.env?.VITE_READ_ONLY_PREVIEW !== 'true';
