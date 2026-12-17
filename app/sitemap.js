import config from "@config/config.json";
import { getListPage, getSinglePage } from "@lib/contentParser";
import { siteUrl } from "@lib/utils/seo";

const { blog_folder, pagination } = config.settings;

// lastmod comes from content, never the build time: a date that changes on every deploy
// teaches Google to ignore it. Pages use their `lastmod` frontmatter (update it when the
// page content changes); posts use `lastmod` or their publish `date`. No date = omitted.
const toDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && !isNaN(date) ? date : undefined;
};
const latest = (...dates) => {
  const valid = dates.filter(Boolean);
  return valid.length ? new Date(Math.max(...valid)) : undefined;
};

// Served at /sitemap.xml. Built from /content, so new pages and posts are added automatically.
export default async function sitemap() {
  const home = (await getListPage("content/_index.md")).frontmatter;
  const blogIndex = (await getListPage(`content/${blog_folder}/_index.md`)).frontmatter;

  const pages = getSinglePage("content")
    .filter((page) => !page.frontmatter.noindex)
    .map((page) => ({
      url: `${siteUrl}/${page.slug}`,
      lastModified: toDate(page.frontmatter.lastmod),
      changeFrequency: "monthly",
      priority: page.frontmatter.layout === "service" ? 0.9 : 0.7,
    }));

  const posts = getSinglePage(`content/${blog_folder}`)
    .filter((post) => !post.frontmatter.noindex)
    .map((post) => ({
      url: `${siteUrl}/${blog_folder}/${post.slug}`,
      lastModified: toDate(post.frontmatter.lastmod || post.frontmatter.date),
      changeFrequency: "yearly",
      priority: 0.6,
    }));

  // Blog listing pages change when a post is added or edited.
  const newestPost = latest(...posts.map((post) => post.lastModified));

  const totalBlogPages = Math.ceil(posts.length / pagination);
  const blogPages = Array.from({ length: Math.max(totalBlogPages - 1, 0) }, (_, i) => ({
    url: `${siteUrl}/${blog_folder}/page/${i + 2}`,
    lastModified: newestPost,
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [
    { url: `${siteUrl}/`, lastModified: toDate(home.lastmod), changeFrequency: "weekly", priority: 1 },
    {
      url: `${siteUrl}/${blog_folder}`,
      lastModified: latest(toDate(blogIndex.lastmod), newestPost),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...pages,
    ...blogPages,
    ...posts,
  ];
}
