import { NextRequest, NextResponse } from "next/server";

/**
 * Affiliate redirect safety:
 * - Only destinations registered by a trusted provider belong here.
 * - Never accept arbitrary `?url=` destinations (open-redirect vulnerability).
 * - Demo mode intentionally has no purchase destination.
 */
const approvedDestinations = new Map<string,string>();
export async function GET(_request: NextRequest, context: { params: Promise<{offerId:string}> }) {
  const { offerId } = await context.params;
  const destination = approvedDestinations.get(offerId);
  if (!destination) return NextResponse.json(
    { error:"Link zakupu nie jest dostępny. Oferta demonstracyjna nie prowadzi do sprzedawcy." },
    { status:404 }
  );
  const url = new URL(destination);
  if (url.protocol !== "https:") return NextResponse.json({error:"Niedozwolony adres."},{status:400});
  return NextResponse.redirect(url, { status:302 });
}