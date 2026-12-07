const APP_ORIGIN = 'https://communityconnect.siza.com.au';
const FEED_HOSTS = new Set(['communityconnect.siza.com.au', 'communityconnect.siza.info', 'communityevents.siza.info']);
export function canonicalCalendarFeed(value) {
  try {
    if (typeof value !== 'string') return null;
    const url = new URL(value);
    const secret = url.searchParams.get('s');
    if (url.protocol !== 'https:' || !FEED_HOSTS.has(url.hostname) || url.port || url.username || url.password || url.hash
        || url.pathname !== '/cal' || [...url.searchParams].length !== 1 || !/^[A-Za-z0-9_-]{43}$/.test(secret || '')) return null;
    return `${APP_ORIGIN}/cal?s=${secret}`;
  } catch { return null; }
}
