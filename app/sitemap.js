import config from "@config/config.json";
import { getSinglePage } from "@lib/contentParser";
import { siteUrl } from "@lib/utils/seo";

const { blog_folder, pagination } = config.settings;

// Served at /sitemap.xml. Built from /content, so new pages and posts are added automatically.
export default function sitemap() {
  const now = new Date();

  const pages = getSinglePage("content")
    .filter((page) => !page.frontmatter.noindex)
    .map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: page.frontmatter.layout === "service" ? 0.9 : 0.7,
    }));

  const posts = getSinglePage(`content/${blog_folder}`)
    .filter((post) => !post.frontmatter.noindex)
    .map((post) => ({
      url: `${siteUrl}/${blog_folder}/${post.slug}`,
      lastModified: new Date(post.frontmatter.date || now),
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  const totalBlogPages = Math.ceil(posts.length / pagination);
  const blogPages = Array.from({ length: Math.max(totalBlogPages - 1, 0) }, (_, i) => ({
    url: `${siteUrl}/${blog_folder}/page/${i + 2}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/${blog_folder}`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...pages,
    ...blogPages,
    ...posts,
  ];
}
