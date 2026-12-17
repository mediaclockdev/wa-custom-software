import config from "@config/config.json";
import GSAPWrapper from "@layouts/components/GSAPWrapper";
import PostSingle from "@layouts/PostSingle";
import { getSinglePage } from "@lib/contentParser";
import { sortByDate } from "@lib/utils/sortFunctions";
import JsonLd from "@layouts/components/JsonLd";
import {
  blogPostingSchema,
  breadcrumbSchema,
  graph,
  webPageSchema,
} from "@lib/utils/schema";
import { buildMetadata, excerpt } from "@lib/utils/seo";
import { notFound } from "next/navigation";
const { blog_folder } = config.settings;

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const posts = getSinglePage(`content/${blog_folder}`);
  const post = posts.find((p) => p.slug === params.single);
  if (!post) return {};
  const { frontmatter, content } = post;
  return {
    ...buildMetadata({
      title: frontmatter.title,
      meta_title: frontmatter.meta_title,
      description: frontmatter.description || excerpt(content),
      image: frontmatter.image,
      canonical: frontmatter.canonical,
      noindex: frontmatter.noindex,
      path: `/${blog_folder}/${post.slug}`,
      type: "article",
    }),
  };
}

// post single layout
const Article = async ({ params }) => {
  const { single } = params;
  const posts = await getSinglePage(`content/${blog_folder}`);
  const post = posts.filter((p) => p.slug == single);
  if (!post[0]) notFound();
  const recentPosts = sortByDate(posts).filter((post) => post.slug !== single);
  const { frontmatter, content } = post[0];
  const path = `/${blog_folder}/${single}`;
  const description = frontmatter.description || excerpt(content);
  const crumbs = [
    { name: "Blog", path: `/${blog_folder}` },
    { name: frontmatter.title, path },
  ];

  return (
    <GSAPWrapper>
      <JsonLd
        data={graph(
          webPageSchema({ path, title: frontmatter.title, description, image: frontmatter.image, crumbs }),
          breadcrumbSchema(path, crumbs),
          blogPostingSchema({ path, description, ...frontmatter }),
        )}
      />
      <PostSingle
        frontmatter={frontmatter}
        content={content}
        recentPosts={recentPosts}
      />
    </GSAPWrapper>
  );
};

// get post single slug
export async function generateStaticParams() {
  const allSlug = await getSinglePage(`content/${blog_folder}`);
  return allSlug.map((item) => ({
    single: item.slug,
  }));
}

export default Article;
