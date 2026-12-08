import config from "@config/config.json";
import { plainify } from "@lib/utils/textConverter";

// Absolute origin of the live site, e.g. https://wasoftwaredevelopment.com.au (no trailing slash).
// Set NEXT_PUBLIC_SITE_URL in the hosting environment to override config.site.base_url.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || config.site.base_url
).replace(/\/+$/, "");

// Plain-text summary of markdown content, cut at a word boundary.
export const excerpt = (content, length = 155) => {
  if (!content) return undefined;
  const text = (plainify(
    content
      .replace(/^#+\s.*$/gm, " ") // drop markdown headings
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // drop images
      .replace(/<[^>]+>/g, " "), // drop raw html/mdx tags
  ) || "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= length) return text;
  return text.slice(0, text.lastIndexOf(" ", length)).replace(/[,.;:]$/, "") + "…";
};

// Build a Next.js Metadata object for one page.
export const buildMetadata = ({
  title,
  meta_title,
  description,
  image,
  path = "/",
  canonical,
  noindex,
  type = "website",
}) => {
  const pageTitle = plainify(meta_title || title) || config.site.title;
  const pageDescription =
    plainify(description) || config.metadata.meta_description;
  const url = canonical || path;
  const images = [image || config.metadata.meta_image];

  return {
    // The layout template appends " | <site title>"; skip it when the result would
    // be truncated in search results, or when the title already names the brand.
    title:
      path === "/" ||
      pageTitle.includes(config.site.title) ||
      pageTitle.length + config.site.title.length + 3 > 60
        ? { absolute: pageTitle }
        : pageTitle,
    description: pageDescription,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: pageTitle,
      description: pageDescription,
      siteName: config.site.title,
      locale: "en_AU",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images,
    },
    ...(noindex && { robots: { index: false, follow: false } }),
  };
};
