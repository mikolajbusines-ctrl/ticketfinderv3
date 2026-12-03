export type TicketCategory = "concert" | "train" | "bus" | "sport" | "attraction" | "cinema" | "other";
export type SellerStatus = "verified_official" | "verified_reseller" | "unverified";
export type TicketOffer = {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  sellerName: string;
  sellerStatus: SellerStatus;
  priceAmount: number | null;
  priceCurrency: string | null;
  startsAt: string | null;
  destinationUrl: string;
  popularity: number | null;
  source: string;
  isDemo: boolean;
  lastCheckedAt: string | null;
};
export type SearchResponse = {
  items: TicketOffer[];
  total: number;
  demo: boolean;
  providers: { name: string; status: "demo" | "connected" | "unavailable" }[];
};