export const INVITEE_LIMIT = 50;
export function normaliseInviteePhone(value) {
  if (typeof value !== 'string' || value.length > 40 || !/^[+\d ().-]+$/.test(value)) throw Error('Enter a valid Australian mobile number.');
  let number = value.replace(/[ ().-]/g, '');
  if (/^04\d{8}$/.test(number)) number = '+61' + number.slice(1);
  if (/^614\d{8}$/.test(number)) number = '+' + number;
  if (!/^\+614\d{8}$/.test(number)) throw Error('Enter a valid Australian mobile number.');
  return number;
}
export function addInviteeNumbers(existing, incoming) {
  const result = [...new Set([...existing, ...incoming.map(normaliseInviteePhone)])];
  if (result.length > INVITEE_LIMIT) throw Error('An event can have at most 50 invited mobile numbers.');
  return result;
}
// Names remain on-device. Only selected, normalised numbers enter a submission.
export function filterInviteeContacts(contacts, search) {
  const needle=String(search || '').trim().toLowerCase(),rawDigits=/^[+\d ().-]+$/.test(needle)?needle.replace(/\D/g,''):'';
  const digits=rawDigits.startsWith('04')?'61'+rawDigits.slice(1):rawDigits;
  return contacts.filter(row=>!needle || String(row.name||'').toLowerCase().includes(needle) || digits && row.phone.replace(/\D/g,'').includes(digits));
}
export function matchingContacts(contacts, search) {
  return filterInviteeContacts(contacts,search).slice(0,30);
}
