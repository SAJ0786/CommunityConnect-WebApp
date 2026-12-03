import test from 'node:test';
import assert from 'node:assert/strict';
import { attendanceEvent, attendanceClosed } from '../src/attendance/attendanceModel.mjs';
import { createAttendanceStore } from '../src/attendance/attendanceStore.mjs';

test('attendance distinguishes registration intent from ordinary events and closes unavailable events',()=>{
 assert.deepEqual(attendanceEvent({id:'one',registrationOnly:true}),{kind:'registration',eventId:'one'});
 assert.deepEqual(attendanceEvent({id:'one'}),{kind:'ordinary',eventId:'one'});
 assert.equal(attendanceClosed({status:'active'}),false);
 assert.equal(attendanceClosed({registrationOnly:true,status:'approved'}),false);
 for(const event of [{hidden:true,status:'active'},{status:'pending'},{status:'inactive'},{registrationOnly:true,status:'cancelled'},{registrationOnly:true,status:'approved',deletedAt:'now'}])assert.equal(attendanceClosed(event),true);
});
test('failed guest saves preserve the last confirmed response and isolate switched sessions',async()=>{
 let uid='guest-one',next,write;
 const store=createAttendanceStore({currentUid:()=>uid,watchOwn:(_uid,callback)=>{next=callback;return()=>{};},read:async()=>({response:'going',revision:1}),write:async data=>write(data),requestId:()=> 'unique'});
 const stop=store.subscribe(uid,()=>{});next({'ordinary:one':{response:'going',revision:1}});
 write=async()=>{throw Error('Network unavailable');};
 await assert.rejects(store.respond(uid,{id:'one'},'notGoing'),/Network/);
 assert.equal(store.snapshot(uid).responses['ordinary:one'].response,'going');
 assert.equal(store.snapshot(uid).busy['ordinary:one'],false);
 let resolve;write=()=>new Promise(done=>resolve=done);
 const pending=store.respond(uid,{id:'one'},'unsure');uid='guest-two';resolve({response:'unsure',revision:2});
 await assert.rejects(pending,/session changed/);
 assert.deepEqual(store.snapshot(uid).responses,{});stop();
});
