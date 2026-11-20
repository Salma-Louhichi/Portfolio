import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const currentIP =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "0.0.0.0";

  const previousIP = request.cookies.get("user-ip")?.value;
  const response = NextResponse.next();

  // Country lookup (used to suggest a language). Needs your own free token from ipinfo.io in IPINFO_TOKEN.
  const token = process.env.IPINFO_TOKEN;
  if (token && currentIP !== previousIP) {
    try {
      const geoRes = await fetch(`https://api.ipinfo.io/lite/${currentIP}`,
        {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );
      const countryInfo = await geoRes.json();

      response.cookies.set("user-ip", currentIP, { httpOnly: true, path: "/" });
      response.cookies.set("user-country-code", countryInfo.country_code || "Unknown", { httpOnly: true, path: "/" });
      response.cookies.set("user-country", countryInfo.country || "Unknown", { httpOnly: true, path: "/" });
    } catch (err) {
      console.error("Error fetching country:", err);
      response.cookies.set("user-ip", currentIP, { httpOnly: true, path: "/" });
    }
  }

  return response;
}

export const config = {
  matcher: "/:path*",
};