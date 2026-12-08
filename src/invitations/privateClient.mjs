// Shared native/web contract. The SDK adapters supply Auth/App Check; the server
// alone decides ownership and access. Sending is deliberately absent.
export function createPrivateEventsClient(call,{enabled=false}={}) {
  const invoke=async(name,data)=>{if(!enabled)throw Error('Private events are not available in this release.');return (await call(name,data)).data;};
  return Object.freeze({
    save:({eventId,expectedRevision,createKey,draft,numbers})=>invoke('savePrivateEvent',{draft,...(eventId?{eventId,expectedRevision}:{createKey,numbers})}),
    get:eventId=>invoke('getPrivateEvent',{eventId}),
    list:(scope='invited',cursor=null)=>invoke('listPrivateEvents',{scope,cursor}),
    add:(eventId,expectedRevision,numbers)=>invoke('addPrivateEventGuests',{eventId,expectedRevision,numbers}),
    change:(eventId,expectedRevision,action,confirmation)=>invoke('changePrivateEvent',{eventId,expectedRevision,action,...(confirmation?{confirmation}:{})}),
    respond:(eventId,response)=>invoke('respondToPrivateEvent',{eventId,response}),
    status:eventId=>invoke('getPrivateEventInvitationStatus',{kind:'ordinary',eventId}),
  });
}
