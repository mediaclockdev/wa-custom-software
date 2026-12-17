import { NextResponse } from "next/server";

// This domain previously hosted a WordPress casino blog. Google still crawls its
// URLs (/?p=12345, /best-casino-bonuses/, /category/...). Answer them with
// 410 Gone so Google removes them, instead of showing the homepage (duplicates)
// or a 404 (slower to drop).

// WordPress query parameters that never appear on this site.
const WP_PARAMS = ["p", "page_id", "cat", "tag", "s", "m", "author", "attachment_id", "preview", "feed", "amp"];

// WordPress-only paths.
const WP_PATH = /^\/(wp-[^/]*|xmlrpc\.php|feed|comments|category|tag|author|amp)(\/|$)/i;

// Words from the old casino spam URLs. None appear in this site's real URLs.
const SPAM_WORDS = /(casino|slots?|pokies|spins|jackpot|bonus(es)?|rummy|betting|gambl|roulette|blackjack|baccarat|andar-bahar|no-deposit|bitcoin-casino|crypto-casino)/i;

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl;

  const isOldUrl =
    WP_PARAMS.some((key) => searchParams.has(key)) ||
    WP_PATH.test(pathname) ||
    SPAM_WORDS.test(pathname);

  if (!isOldUrl) return NextResponse.next();

  return new NextResponse(
    "<!doctype html><title>410 Gone</title><h1>410 Gone</h1><p>This page has been permanently removed. <a href=\"/\">Go to the homepage</a>.</p>",
    {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex",
      },
    },
  );
}

export const config = {
  // Skip Next.js internals, static files, images and the API.
  matcher: ["/((?!_next/|api/|images/|favicon.ico|robots.txt|sitemap.xml|google[0-9a-f]+\\.html).*)"],
};
