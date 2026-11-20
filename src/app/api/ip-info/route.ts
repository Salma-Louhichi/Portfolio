import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const ip = request.cookies.get("user-ip")?.value ?? null;
  const country = request.cookies.get("user-country")?.value ?? null;
  const countryCode = request.cookies.get("user-country-code")?.value ?? null;

  return NextResponse.json({ ip, country, countryCode });
}
