import {useState} from 'react';
import {addInviteeNumbers,matchingContacts,normaliseInviteePhone} from './model.mjs';
export default function InviteePicker({value=[],onChange,locked=[],disabled=false}) {
 const [search,setSearch]=useState(''),[contacts,setContacts]=useState([]),[error,setError]=useState('');
 const add=phone=>{try{onChange(addInviteeNumbers(value,[phone]));setError('');setSearch('');}catch(failure){setError(failure.message);}};
 const choose=async()=>{try{const selected=await navigator.contacts.select(['name','tel'],{multiple:true});const rows=[];for(const contact of selected)for(const number of contact.tel || []){try{rows.push({name:contact.name?.[0] || 'Contact',phone:normaliseInviteePhone(number)});}catch{/* Skip landlines. */}}setContacts(rows);onChange(addInviteeNumbers(value,rows.map(row=>row.phone)));setError('');}catch{setError('Contacts could not be selected. You can enter mobile numbers below.');}};
 return <section aria-label="Invitees"><p><strong>Invitees · {value.length}/50 mobile numbers</strong></p><p className="small">Only selected numbers are saved. Names stay on this device. Saving does not send messages.</p>
  {navigator.contacts?.select && <button type="button" disabled={disabled} onClick={choose}>Choose phone contacts</button>}
  <label>Search contacts or enter an Australian mobile number<input value={search} onChange={e=>setSearch(e.target.value)} disabled={disabled} autoComplete="off"/></label>
  {search.trim() && matchingContacts(contacts,search).filter(row=>!value.includes(row.phone)).map(row=><button type="button" disabled={disabled} key={row.phone} onClick={()=>add(row.phone)}>{row.name} · {row.phone}</button>)}
  <button type="button" disabled={disabled || !search.trim()} onClick={()=>add(search)}>Add mobile number</button>
  <ul>{value.map(phone=><li key={phone}>{phone} {!locked.includes(phone)&&<button type="button" disabled={disabled} aria-label={`Remove ${phone}`} onClick={()=>onChange(value.filter(item=>item!==phone))}>Remove</button>}</li>)}</ul>
  {locked.length>0&&<p className="small">Saved invitees stay on the list. You can add more up to 50 numbers.</p>}{error&&<p role="alert">{error}</p>}
 </section>;
}
