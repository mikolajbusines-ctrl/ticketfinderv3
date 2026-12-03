import { NextResponse } from "next/server";
export function GET() {
  return NextResponse.json({ status:"ok", service:"ticketfinder", timestamp:new Date().toISOString() });
}