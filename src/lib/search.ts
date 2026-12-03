import type { TicketCategory, TicketOffer } from "./types";
import { getProviders, getProviderStatus } from "./providers";

export async function searchTickets(input: { query:string; category?:TicketCategory; limit:number }) {
  const providers = getProviders();
  const batches = await Promise.allSettled(providers.map(p => p.search(input)));
  const items: TicketOffer[] = batches.flatMap(x => x.status === "fulfilled" ? x.value : []);
  return {
    items,
    total: items.length,
    demo: items.length > 0 && items.every(x => x.isDemo),
    providers: getProviderStatus().map(p => batches.some(b => b.status === "rejected") ? {...p, status: "unavailable" as const} : p)
  };
}