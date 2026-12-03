import type { TicketCategory, TicketOffer } from "@/lib/types";

export type ProviderSearchInput = { query: string; category?: TicketCategory; limit: number };
export interface TicketProvider {
  readonly name: string;
  readonly mode: "demo" | "live";
  search(input: ProviderSearchInput): Promise<TicketOffer[]>;
}