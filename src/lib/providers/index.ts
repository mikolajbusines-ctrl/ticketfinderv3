import type { TicketProvider } from './types';
import { ticketmaster } from './ticketmaster';
export function getProviders(): TicketProvider[] { return process.env.TICKETMASTER_API_KEY ? [ticketmaster] : []; }
export function getProviderStatus() { return [{name:'Ticketmaster',status:process.env.TICKETMASTER_API_KEY?'connected' as const:'unavailable' as const}]; }
