import { siteUrl } from "@lib/utils/seo";

// Served at /robots.txt.
// Keep this minimal. Do NOT disallow old WordPress/casino URLs (/?p=, /wp-*, /category/ ...):
// Google must be able to crawl them to see the 410 from middleware.js and drop them.
// Blocking them here would leave them stuck in Search Console as "Indexed, though blocked".
// Do NOT block /_next/ either: Google needs the JS/CSS to render pages.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
