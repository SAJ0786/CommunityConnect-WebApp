import React,{useEffect,useRef,useState} from 'react';
import {onAuthStateChanged,RecaptchaVerifier,signInWithPhoneNumber,setPersistence,browserLocalPersistence,signOut} from 'firebase/auth';
import {httpsCallable} from 'firebase/functions';
import {auth,functions} from '../firebase/firebase';
import {LEGAL_URLS} from '../config/legal.mjs';
import './invitationLanding.css';

const call=async(name,data)=>(await httpsCallable(functions,name)(data)).data;
function phoneNumber(value){let n=String(value||'').replace(/[ ().-]/g,'');if(n.startsWith('04'))n='+61'+n.slice(1);if(n.startsWith('614'))n='+'+n;return n;}
export default function InvitationLanding(){
 const [invite]=useState(()=>new URLSearchParams(location.search).get('invite'));
 const [preview,setPreview]=useState(null),[user,setUser]=useState(null),[restored,setRestored]=useState(false);
 const [joining,setJoining]=useState(false),[phone,setPhone]=useState(''),[code,setCode]=useState(''),[confirmation,setConfirmation]=useState(null);
 const [allowed,setAllowed]=useState(false),[guest,setGuest]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[saved,setSaved]=useState(false);
 const verifier=useRef(null),attempt=useRef(0),submitting=useRef(false),choice=useRef(null);
 useEffect(()=>{const meta=document.createElement('meta'),robots=document.createElement('meta');meta.name='referrer';meta.content='no-referrer';robots.name='robots';robots.content='noindex,nofollow';document.head.append(meta,robots);return()=>{meta.remove();robots.remove();};},[]);
 useEffect(()=>{let active=true;call('getEventInvitationPreview',{invite}).then(value=>{if(active)setPreview(value);}).catch(()=>{if(active)setError('This invitation is unavailable. Please contact the host.');});return()=>{active=false;};},[invite]);
 useEffect(()=>onAuthStateChanged(auth,value=>{setUser(value);setRestored(true);setPhone(value?.phoneNumber||'');setGuest(null);setSaved(false);attempt.current++;}),[]);
 useEffect(()=>{if(!preview||!user?.phoneNumber||submitting.current)return;let active=true;
  call('getEventInvitationGuest',{invite}).then(value=>{if(active&&!submitting.current){setGuest(value);if(choice.current===null)setAllowed(value.reminderAllowed);setSaved(value.joined);}}).catch(()=>{if(active)setError('Could not restore this invitation. Please retry.');});
  return()=>{active=false;};
 },[preview,user?.uid,invite]);
 useEffect(()=>()=>{attempt.current++;try{verifier.current?.clear();}catch{}},[]);
 const act=async work=>{if(busy)return;setBusy(true);setError('');try{await work();}catch(e){setError(e.code==='auth/invalid-verification-code'?'That code is incorrect. Please try again.':e.code==='auth/too-many-requests'?'Too many attempts. Please wait before trying again.':e.message||'Please try again.');}finally{setBusy(false);}};
 const join=async()=>{
   const result=await call('joinEventInvitation',{invite,phone:phoneNumber(phone),accepted:true,joinVersion:preview.joinVersion,
    whatsappAllowed:allowed,noticeVersion:preview.noticeVersion});
   setGuest({joined:true,response:result.response,reminderAllowed:result.reminderAllowed??guest?.reminderAllowed});setSaved(true);
   window.setTimeout(openApp,800);
 };
 const submit=()=>act(async()=>{
  const number=phoneNumber(phone);if(!/^\+614\d{8}$/.test(number))throw Error('Enter an Australian mobile number, such as 04XX XXX XXX.');
  if(user?.phoneNumber===number){await join();return;}
  await setPersistence(auth,browserLocalPersistence);
  try{verifier.current?.clear();}catch{}
  verifier.current=new RecaptchaVerifier(auth,'invitation-recaptcha',{size:'invisible'});
  setConfirmation(await signInWithPhoneNumber(auth,number,verifier.current));
 });
 const verify=()=>act(async()=>{
  if(!/^\d{6}$/.test(code))throw Error('Enter the six-digit SMS code.');
  submitting.current=true;
  try{await confirmation.confirm(code);setConfirmation(null);setCode('');await join();}
  finally{submitting.current=false;}
 });
 const openApp=()=>{location.href=`/app?event=${encodeURIComponent(preview.eventId)}`;};
 const title=preview?`Invitation for ${preview.eventType} from ${preview.hostName}`:'Your event invitation';
 return <main className="invitation-page"><article className="invitation-card">
  <header className="invitation-brand"><img src="/icons/icon-192.png" alt=""/><span>COMMUNITY CONNECT<br/><strong>You’re invited</strong></span></header>
  <h1>{title}</h1>{preview&&<><p className="invitation-date">{new Date(`${preview.eventDate}T12:00:00`).toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · {preview.startTime}</p>
  {preview.description&&<p>{preview.description}</p>}
  {saved?<section role="status"><h2>You’re on the guest list</h2><p>Your response: {guest?.response==='notGoing'?'Not going':guest?.response==='unsure'?'Not sure':'Going'}. Reopening this page won’t change it.</p>
   <p>Full event details and changes to your response are available in the app. If you prefer not to use the app, contact the host for details.</p>
   <button className="invitation-primary" onClick={openApp}>Open app to view event</button>
   {guest?.reminderAllowed&&<button disabled={busy} className="invitation-secondary" onClick={()=>act(async()=>{await call('setEventInvitationReminderPreference',{invite,allowed:false});setGuest({...guest,reminderAllowed:false});setAllowed(false);})}>Turn off WhatsApp messages</button>}
   {!guest?.reminderAllowed&&<p className="invitation-small">WhatsApp reminders are off.</p>}
  </section>:<>
   {!joining?<><h2>Would you like to be included in the guest list?</h2><p>Joining confirms you’re going. You can change your response in the app.</p><button disabled={!restored} className="invitation-primary" onClick={()=>setJoining(true)}>Yes, join the guest list</button></>:<form onSubmit={e=>{e.preventDefault();confirmation?verify():submit();}}>
    <label htmlFor="invitation-phone">Your mobile number</label><input id="invitation-phone" type="tel" autoComplete="tel" required value={phone} disabled={busy||!!confirmation} onChange={e=>{setPhone(e.target.value);setGuest(null);}} placeholder="04XX XXX XXX"/>
    {user?.phoneNumber===phoneNumber(phone)&&<p className="invitation-small">Your number is already verified on this browser.</p>}
    <label className="invitation-check"><input type="checkbox" checked={allowed} disabled={busy||!!confirmation} onChange={e=>{choice.current=e.target.checked;setAllowed(e.target.checked);}}/><span>{preview.notice}</span></label>
    <p className="invitation-small">Joining shares your mobile number with the host and marks you as Going. WhatsApp reminders are optional.</p>
    {confirmation&&<><label htmlFor="invitation-code">SMS verification code</label><input id="invitation-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,''))}/><p className="invitation-small">Enter the code sent to {phone}. Verification will save your guest-list choice.</p></>}
    <button disabled={busy} className="invitation-primary" type="submit">{busy?'Please wait…':confirmation?'Verify mobile number':user?.phoneNumber===phoneNumber(phone)?'Join guest list & continue to app':'Verify number & join guest list'}</button>
    {confirmation&&<button type="button" className="invitation-secondary" disabled={busy} onClick={()=>{setConfirmation(null);setCode('');}}>Change number or resend code</button>}
    <p className="invitation-small">SMS verification uses Google Firebase. Your number is sent to Google for verification and abuse prevention. Standard SMS rates may apply. <a href={LEGAL_URLS.privacy}>Privacy Policy</a></p>
   </form>}
  </>}
  {user?.phoneNumber&&<button className="invitation-secondary" disabled={busy} onClick={()=>act(async()=>{await signOut(auth);setConfirmation(null);setAllowed(false);setJoining(true);})}>Use a different mobile number</button>}
  </>}
  {error&&<p className="invitation-error" role="alert">{error}</p>}
  {!preview&&!error&&<p role="status">Loading your invitation…</p>}
  <div id="invitation-recaptcha"/>
  <footer><a href={LEGAL_URLS.privacy}>Privacy Policy</a> · <a href={LEGAL_URLS.terms}>Terms of Use</a></footer>
 </article></main>;
}
