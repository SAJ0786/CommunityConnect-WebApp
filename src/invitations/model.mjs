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
// Only the selected numbers go to the server. Keep their on-device names and
// retain unmatched contacts for personal sharing without exposing a reason.
export function reviewInvitees(selected,members) {
  const rows=[...new Map(selected.map(row=>{
    const phone=normaliseInviteePhone(row.phone);return [phone,{name:String(row.name||'Contact').trim().slice(0,100)||'Contact',phone}];
  })).values()];
  if(rows.length>INVITEE_LIMIT)throw Error('Select at most 50 guests.');
  const allowed=new Set((members||[]).map(row=>normaliseInviteePhone(row.phone)));
  return {ready:rows.filter(row=>allowed.has(row.phone)),personal:rows.filter(row=>!allowed.has(row.phone)),numbers:rows.map(row=>row.phone)};
}
