// Local browser integration of the real invitation component. Firebase/SMS are
// explicit synthetic adapters; never uses production numbers, tokens or records.
import {createServer} from 'vite';
import react from '@vitejs/plugin-react';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const records=[];
const modules={
 entry:`import React from 'react';import {createRoot} from 'react-dom/client';import Component from '/src/invitations/InvitationLanding.jsx';import '/src/styles/theme.css';createRoot(document.getElementById('root')).render(React.createElement(Component));`,
 firebase:`export const auth={currentUser:null};export const functions={};`,
 auth:`const scenario=new URLSearchParams(location.search).get('scenario');let user=['return','verified'].includes(scenario)?{uid:'fixture',phoneNumber:'+61422222222'}:null;
 export function onAuthStateChanged(auth,fn){window.__authCallback=fn;auth.currentUser=user;queueMicrotask(()=>fn(user));return()=>{};}
 export const browserLocalPersistence={};export async function setPersistence(){}
 export class RecaptchaVerifier{async render(){return 1}clear(){}}
 export async function signOut(auth){user=null;auth.currentUser=null;window.__authCallback(null);}
 export async function signInWithPhoneNumber(auth,phone){window.__record({name:'sms',phone});return {confirm:async code=>{if(code!=='123456')throw Object.assign(Error('Incorrect code'),{code:'auth/invalid-verification-code'});user={uid:'fixture',phoneNumber:phone};auth.currentUser=user;window.__authCallback(user);return {user};}};}`,
 functions:`export const httpsCallable=(_,name)=>async data=>{await window.__record({name,data});
 const scenario=new URLSearchParams(location.search).get('scenario');
 const values={getEventInvitationPreview:{eventId:'fixture',eventType:'Dinner',hostName:'Test Host',eventDate:'2026-12-20',startTime:'18:00',description:'A community gathering',noticeVersion:'whatsapp-event-reminders-v1',notice:'Send me WhatsApp reminders for this event from Community Connect Australia. I can unsubscribe anytime.',joinVersion:'guest-going-v1'},getEventInvitationGuest:{joined:scenario==='return',response:scenario==='return'?'notGoing':null,reminderAllowed:false},joinEventInvitation:{eventId:'fixture',response:'going',reminderAllowed:data.whatsappAllowed},setEventInvitationReminderPreference:{allowed:false}};
 return {data:values[name]};};`,
};
const fixture={name:'synthetic-invitation-adapters',enforce:'pre',resolveId(id,importer){
 if(id==='/__invitation_entry.js')return '\0invitation:entry';
 if(importer?.replaceAll('\\','/').endsWith('/InvitationLanding.jsx')){
  if(id==='firebase/auth')return '\0invitation:auth';if(id==='firebase/functions')return '\0invitation:functions';if(id==='../firebase/firebase')return '\0invitation:firebase';
 }
},load(id){if(id.startsWith('\0invitation:'))return modules[id.slice('\0invitation:'.length)];},configureServer(server){server.middlewares.use((req,res,next)=>{if(!req.url.startsWith('/__invitation_test'))return next();res.setHeader('Content-Type','text/html');server.transformIndexHtml(req.url,'<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><div id="root"></div><script type="module" src="/__invitation_entry.js"></script></body></html>').then(html=>res.end(html)).catch(next);});}};
const server=await createServer({configFile:false,plugins:[fixture,react()],server:{host:'127.0.0.1',port:4191,strictPort:true},logLevel:'error'});
let browser;
try{
 await server.listen();browser=await chromium.launch({channel:'msedge',headless:true});
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:844}}),page=await context.newPage();
  page.on('pageerror',error=>console.error('Fixture page error:',error.message));
  await page.exposeFunction('__record',record=>records.push(record));
  await page.route('**/app?event=fixture',route=>route.fulfill({contentType:'text/html',body:'<h1>App handoff</h1>'}));
  await page.goto('http://127.0.0.1:4191/__invitation_test?invite=synthetic');
  await page.getByRole('button',{name:'Yes, join the guest list'}).click();
  assert.equal(await page.getByRole('checkbox').isChecked(),false);
  await page.getByLabel('Your mobile number').fill('0422222222');await page.getByRole('checkbox').check();
  await page.getByRole('button',{name:'Verify number & join guest list'}).click();
  await page.getByLabel('SMS verification code').fill('111111');await page.getByRole('button',{name:'Verify mobile number',exact:true}).click();
  await page.getByRole('alert').filter({hasText:'incorrect'}).waitFor();
  await page.getByLabel('SMS verification code').fill('123456');await page.getByRole('button',{name:'Verify mobile number',exact:true}).click();
  await page.waitForURL('**/app?event=fixture');
  const join=records.filter(r=>r.name==='joinEventInvitation').at(-1);assert.equal(join.data.whatsappAllowed,true);assert.equal(join.data.accepted,true);
  const before=records.length;
  await page.goto('http://127.0.0.1:4191/__invitation_test?invite=synthetic&scenario=return');
  await page.getByRole('heading',{name:'You’re on the guest list'}).waitFor();
  await page.getByText('Your response: Not going.',{exact:false}).waitFor();
  assert.equal(records.slice(before).some(r=>['sms','joinEventInvitation'].includes(r.name)),false);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await context.close();
 }
 console.log('PASS real mobile/desktop invitation UI: optional unchecked consent, SMS retry, recorded choice survives verification, app handoff, trusted revisit without SMS/duplicate join, preserved Not going and no horizontal overflow. Synthetic adapters only.');
}finally{await browser?.close();await server.close();}
