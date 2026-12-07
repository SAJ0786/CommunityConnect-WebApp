import {useEffect,useState} from 'react';
import InviteePicker from './InviteePicker';
export default function RegistrationInvitationPanel({event,api,onReload}) {
 const [saved,setSaved]=useState([]),[numbers,setNumbers]=useState([]),[revision,setRevision]=useState(event.revision),[busy,setBusy]=useState(true),[error,setError]=useState('');
 useEffect(()=>{let active=true;setBusy(true);api.invitees(event.id).then(result=>{if(active){setSaved(result.numbers);setNumbers(result.numbers);setRevision(result.revision);}}).catch(failure=>{if(active)setError(failure.message);}).finally(()=>{if(active)setBusy(false);});return()=>{active=false;};},[event.id,event.revision,api]);
 const add=async()=>{setBusy(true);setError('');try{await api.addInvitees(event.id,revision,numbers.filter(phone=>!saved.includes(phone)));onReload?.();}catch(failure){setError(failure.message);}finally{setBusy(false);}};
 const publish=async()=>{if(!window.confirm('Make this event public permanently? Anyone can discover it.'))return;setBusy(true);try{await api.makePublic(event.id,revision);onReload?.();}catch(failure){setError(failure.message);}finally{setBusy(false);}};
 return <section className="card"><h3>Invitation list</h3><InviteePicker value={numbers} onChange={setNumbers} locked={saved} disabled={busy}/><button disabled={busy||numbers.length===saved.length} onClick={add}>Save additional invitees</button><button disabled={busy||event.hidden} onClick={publish}>Make public</button><p>Saving invitees sends no messages. WhatsApp sending is awaiting final setup.</p>{error&&<p role="alert">{error}</p>}</section>;
}
