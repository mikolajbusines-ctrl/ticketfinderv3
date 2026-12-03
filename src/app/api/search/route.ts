import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { searchTickets } from "@/lib/search";

const schema = z.object({
  q: z.string().trim().max(160).default(""),
  category: z.enum(["concert","train","bus","sport","attraction","cinema","other"]).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20)
});

export async function GET(request: NextRequest) {
  const parsed = schema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!parsed.success) return NextResponse.json({ error:"Nieprawidłowe parametry wyszukiwania." }, { status:400 });
  try {
    const result = await searchTickets({ query:parsed.data.q, category:parsed.data.category, limit:parsed.data.limit });
    return NextResponse.json(result, { headers:{ "Cache-Control":"no-store" } });
  } catch {
    return NextResponse.json({ error:"Wyszukiwanie jest chwilowo niedostępne." }, { status:503 });
  }
}