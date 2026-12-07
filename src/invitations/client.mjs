import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase/firebase';
import { PRIVATE_EVENTS_ENABLED } from '../config/releaseGates.mjs';
import { createPrivateEventsClient } from './privateClient.mjs';
export const privateEvents=createPrivateEventsClient((name,data)=>httpsCallable(functions,name)(data),{enabled:PRIVATE_EVENTS_ENABLED});
