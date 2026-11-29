import { NextRequest, NextResponse } from "next/server";

const COOKIE = { httpOnly: true, path: "/" } as const;
const countryName = (code: string) => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
};

/**
 * Finds the visitor's country, used to suggest a language.
 * 1. `?country=DE` in the URL simulates a country (for testing).
 * 2. On Vercel, the free `x-vercel-ip-country` header gives it directly.
 * 3. Elsewhere, an ipinfo.io lookup runs if IPINFO_TOKEN is set.
 */
export async function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const setCountry = (code: string, name?: string) => {
    const c = code.toUpperCase();
    response.cookies.set("user-country-code", c, COOKIE);
    response.cookies.set("user-country", name || countryName(c), COOKIE);
  };

  const simulated = request.nextUrl.searchParams.get("country");
  if (simulated && /^[a-z]{2}$/i.test(simulated)) {
    setCountry(simulated);
    return response;
  }

  const vercelCountry = request.headers.get("x-vercel-ip-country");
  if (vercelCountry && /^[A-Z]{2}$/i.test(vercelCountry)) {
    if (request.cookies.get("user-country-code")?.value !== vercelCountry.toUpperCase()) setCountry(vercelCountry);
    return response;
  }

  const currentIP =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "0.0.0.0";
  const previousIP = request.cookies.get("user-ip")?.value;
  const token = process.env.IPINFO_TOKEN;
  if (token && currentIP !== previousIP) {
    try {
      const geoRes = await fetch(`https://api.ipinfo.io/lite/${currentIP}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const info = await geoRes.json();
      response.cookies.set("user-ip", currentIP, COOKIE);
      if (info.country_code) setCountry(info.country_code, info.country);
    } catch (err) {
      console.error("Error fetching country:", err);
      response.cookies.set("user-ip", currentIP, COOKIE);
    }
  }

  return response;
}

export const config = {
  matcher: "/:path*",
};
