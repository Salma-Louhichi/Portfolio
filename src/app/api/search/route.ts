import Fuse from "fuse.js";
import { NextRequest, NextResponse } from "next/server";
import { fuseData, fuseSearchKeys } from "./fuse-data";

export async function GET(request: NextRequest) {
  const keyword = request.nextUrl.searchParams.get("keyword");
  if (!keyword) return NextResponse.error();

  const fuse = new Fuse(fuseData, {
    keys: fuseSearchKeys,
    threshold: 0.1,
    includeMatches: true,
    isCaseSensitive: false,
    shouldSort: true,
    useExtendedSearch: true,
  });
  // Every word must appear somewhere (Fuse extended search: 'word = include-match, space = AND).
  // Include-matches ignore location, so words deep inside long article content are found too.
  const query = keyword
    .trim()
    .split(/\s+/)
    .map((word) => `'${word}`)
    .join(" ");
  const results = fuse.search(query);
  return NextResponse.json(
    results.map((e) => ({
      ...e,
      matches: e.matches?.filter((x) => x.key === "title"),
    }))
  );
}
