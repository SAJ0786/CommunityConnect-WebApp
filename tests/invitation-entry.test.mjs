import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync('public/app.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
test('universal invitation fallback opens the guest page before download routing',()=>{
 const token='example.'+'a'.repeat(64),destinations=[];
 vm.runInNewContext(script,{URLSearchParams,window:{location:{search:'?invite='+token,replace:url=>destinations.push(url)}}});
 assert.deepEqual(destinations,['/invite?invite='+token]);
});
test('Android app handoff retains the joined event without exposing a phone number',()=>{
 const destinations=[],elements=new Map();
 vm.runInNewContext(script,{URLSearchParams,navigator:{userAgent:'Android'},window:{location:{search:'?event=example',replace:url=>destinations.push(url)}},document:{getElementById:id=>{if(!elements.has(id))elements.set(id,{});return elements.get(id);}},setTimeout:()=>0,encodeURIComponent});
 assert.match(destinations[0],/^intent:\/\/communityconnect\.siza\.com\.au\/app\?event=example#Intent;/);
 assert.match(destinations[0],/package=info\.siza\.communityevents\.app;/);
 assert.doesNotMatch(destinations[0],/phone=/);
});
