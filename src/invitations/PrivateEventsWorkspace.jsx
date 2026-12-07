import {useCallback,useEffect,useRef,useState} from 'react';
import EventForm from '../components/EventForm';
import InviteePicker from './InviteePicker';
import {privateEvents} from './client.mjs';
import {classifyMetroArea} from '../utils/cities';
const choices=[['going','👍 Going'],['unsure','🤔 Not sure'],['notGoing','👎 Not going']];
export default function PrivateEventsWorkspace({user,profile,initialEventId=null,initialScope='invited',onBack,registrationApi,onRegistration}) {
 const [scope,setScope]=useState(initialScope),[rows,setRows]=useState([]),[cursor,setCursor]=useState(null),[eventId,setEventId]=useState(initialEventId),[detail,setDetail]=useState(null),[editing,setEditing]=useState(false),[numbers,setNumbers]=useState([]),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const epoch=useRef(0);
 const load=useCallback(async(more=false)=>{const token=++epoch.current;setBusy(true);setError('');try{
  if(eventId){const result=await privateEvents.get(eventId);if(token===epoch.current){setDetail(result);setNumbers(result.numbers || []);}}
  else{const page=scope==='registration'?await registrationApi.invitations(more?cursor:null):await privateEvents.list(scope,more?cursor:null);if(token===epoch.current){setRows(previous=>more?[...previous,...page.events]:page.events);setCursor(page.nextCursor);}}
 }catch(failure){if(token===epoch.current){setDetail(null);setError(failure.message || 'Could not load invitations.');}}finally{if(token===epoch.current)setBusy(false);}},[eventId,scope,cursor,registrationApi]);
 const loader=useRef(load);loader.current=load;
 useEffect(()=>{setDetail(null);setRows([]);setCursor(null);void loader.current();return()=>{epoch.current++;};},[scope,eventId,user.uid]);
 useEffect(()=>{const refresh=()=>{epoch.current++;setDetail(null);setRows([]);if(!document.hidden)void loader.current();};document.addEventListener('visibilitychange',refresh);return()=>document.removeEventListener('visibilitychange',refresh);},[]);
 const act=async work=>{setBusy(true);setError('');try{await work();await loader.current();}catch(failure){setError(failure.message);}finally{setBusy(false);}};
 const change=(action,row=detail?.event)=>{if(['delete','publish'].includes(action)&&!window.confirm(action==='publish'?'Make this event public permanently? Anyone can discover it.':'Delete this event? Its private access will be removed.'))return;void act(async()=>{await privateEvents.change(row.id,row.revision,action,action==='delete'?'DELETE EVENT':action==='publish'?'MAKE PUBLIC':undefined);if(['delete','publish'].includes(action)){setDetail(null);setEventId(null);}});};
 const event=detail?.event;
 return <div className="card" style={{maxWidth:760,margin:'18px auto'}}>
 <button onClick={()=>eventId?(setEventId(null),setEditing(false)):onBack?.()} disabled={busy}>‹ Back</button><h2>{event?'Invitation-only event':'My invitations'}</h2>
 {error&&<p role="alert">{error}</p>}{busy&&<p role="status">Loading…</p>}
 {!eventId&&<><div className="flex wrap gap">{[['invited','Invited'],['mine','Hosting'],...(registrationApi?[['registration','Registration invitations']]:[]),...(['admin','superAdmin'].includes(profile?.role)?[['management','Admin management']]:[])].map(([value,label])=><button key={value} disabled={busy} aria-pressed={scope===value} onClick={()=>setScope(value)}>{label}</button>)}</div>
 {rows.map(row=><article className="card" key={row.id}><h3>{row.title || row.eventTypeDisplay || row.eventType}{row.hostName?` · ${row.hostName}`:''}</h3><p>{row.eventDate || row.date} {row.startTime || ''}</p><p>{row.hidden?'Hidden · organiser access only':'Invitation only'}</p>{row.moderationOnly?<button disabled={busy} onClick={()=>change('delete',row)}>Delete hidden event</button>:<button disabled={busy} onClick={()=>scope==='registration'?onRegistration(row):setEventId(row.id)}>Open event</button>}</article>)}
 {!busy&&!rows.length&&!error&&<p>No invitations yet. Invitations match your verified mobile number.</p>}{cursor&&<button disabled={busy} onClick={()=>load(true)}>Load more</button>}</>}
 {event&&!editing&&<><h3>{event.eventTypeDisplay || event.eventType} · {event.hostName}</h3><p>{event.eventSubject}</p><p>{event.eventDate} · {event.startTime} {event.endTime}</p><p>{event.address?.fullAddress}</p><p>{event.hostPhone}</p><p style={{whiteSpace:'pre-wrap'}}>{event.notes}</p>
 {event.hidden&&<p>Hidden · only the organiser may open this event.</p>}{detail.totals&&<p>{choices.map(([key,label])=>`${label}: ${detail.totals[key] || 0}`).join(' · ')}</p>}
 {detail.rights.canRespond&&<section aria-label="Your response">{choices.map(([response,label])=><button key={response} aria-pressed={detail.response===response} disabled={busy} onClick={()=>act(()=>privateEvents.respond(event.id,detail.response===response?null:response))}>{label}</button>)}</section>}
 {detail.rights.canManage&&<><button disabled={busy} onClick={()=>setEditing(true)}>Edit event</button><InviteePicker value={numbers} onChange={setNumbers} locked={detail.numbers} disabled={busy}/><button disabled={busy||numbers.length===detail.numbers.length} onClick={()=>act(()=>privateEvents.add(event.id,event.revision,numbers.filter(phone=>!detail.numbers.includes(phone))))}>Save additional invitees</button><p className="small">Saving invitees sends no messages. WhatsApp sending is awaiting final setup.</p><button disabled={busy} onClick={()=>change(event.hidden?'restore':'hide')}>{event.hidden?'Restore':'Hide'} event</button><button disabled={busy||event.hidden} onClick={()=>change('publish')}>Make public</button><button disabled={busy} onClick={()=>change('delete')}>Delete event</button></>}
 </>}
 {event&&editing&&<EventForm initialEvent={event} user={user} profile={profile} saving={busy} invitationModeEnabled onCancel={()=>setEditing(false)} onSubmit={draft=>act(async()=>{if(draft.visibility==='public')throw Error('Use Make public from the event card to confirm this permanent change.');await privateEvents.save({eventId:event.id,expectedRevision:event.revision,draft:{...draft,metroArea:classifyMetroArea(draft.address)}});setEditing(false);})}/>}
 {error&&<button disabled={busy} onClick={()=>load()}>Try again</button>}
 </div>;
}
