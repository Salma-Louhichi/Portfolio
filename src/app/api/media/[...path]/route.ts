/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, {params}: any) {
  try {
    const targetUrl = `${process.env.WP_URL}/wp-content/uploads/${(await params).path.join('/') }`;

    const response = await fetch(targetUrl,{next: {
        revalidate: 3600 * 12 // once a day
    }});

    // if not media then it's not found - problem goes back to server
    if (['audio/','video/','image/'].every(e=>!response.headers.get('Content-Type')!.toLowerCase().match(e))) {
      return NextResponse.json(
        { error: `Failed to fetch image: ${response.statusText}` },
        { status: response.status }
      );
    }

    const buffer = await response.arrayBuffer();

    // Set appropriate headers for image response
    return new NextResponse(Buffer.from(buffer), {
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
      status: 200,
    })
  } catch (error) {
    console.error("Error fetching image:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
