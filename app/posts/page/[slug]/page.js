import Pagination from "@components/Pagination";
import config from "@config/config.json";
import Cta from "@layouts/components/Cta";
import GSAPWrapper from "@layouts/components/GSAPWrapper";
import { getListPage, getSinglePage } from "@lib/contentParser";
import Post from "@partials/Post";
import Breadcrumbs from "@layouts/components/Breadcrumbs";
import JsonLd from "@layouts/components/JsonLd";
import { breadcrumbSchema, graph, webPageSchema } from "@lib/utils/schema";
import { buildMetadata, excerpt } from "@lib/utils/seo";
const { blog_folder } = config.settings;

// Only pre-built pages exist. Anything else (e.g. /posts/page/99) is a 404 instead of
// a runtime render, which fails on Vercel because /content is not bundled (500 error).
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const currentPage = parseInt((params && params.slug) || 1);
  const { frontmatter } = await getListPage(`content/${blog_folder}/_index.md`);
  const title = currentPage > 1 ? `${frontmatter.title} - Page ${currentPage}` : frontmatter.title;
  return buildMetadata({
    title,
    meta_title: currentPage > 1 ? undefined : frontmatter.meta_title,
    description:
      currentPage > 1 && frontmatter.description
        ? excerpt(`Page ${currentPage}: ${frontmatter.description}`)
        : frontmatter.description,
    path: currentPage > 1 ? `/${blog_folder}/page/${currentPage}` : `/${blog_folder}`,
  });
}

// blog pagination
const BlogPagination = async ({ params }) => {
  //
  const currentPage = parseInt((params && params.slug) || 1);
  const { pagination } = config.settings;
  const posts = await getSinglePage(`content/${blog_folder}`);
  const postIndex = await getListPage(`content/${blog_folder}/_index.md`);
  //
  const indexOfLastPost = currentPage * pagination;
  const indexOfFirstPost = indexOfLastPost - pagination;
  const totalPages = Math.ceil(posts.length / pagination);
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const { frontmatter } = postIndex;
  const { title } = frontmatter;
  const path = currentPage > 1 ? `/${blog_folder}/page/${currentPage}` : `/${blog_folder}`;
  const crumbs = [
    { name: title, path: `/${blog_folder}` },
    ...(currentPage > 1 ? [{ name: `Page ${currentPage}`, path }] : []),
  ];

  return (
    <GSAPWrapper>
      <JsonLd
        data={graph(
          webPageSchema({
            path,
            title: frontmatter.meta_title || title,
            description: frontmatter.description,
            type: "CollectionPage",
            crumbs,
          }),
          breadcrumbSchema(path, crumbs),
        )}
      />
      <section className="section pt-4">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 tracking-tight">
            {title}
          </h1>
        </div>
        {/* <Breadcrumbs /> */}
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-center pb-6">
            {currentPosts.map((post, i) => (
              <div key={`key-${i}`}>
                <Post post={post} />
              </div>
            ))}
          </div>
          <Pagination
            section={blog_folder}
            totalPages={totalPages}
            currentPage={currentPage}
          />
        </div>
      </section>
    </GSAPWrapper>
  );
};

export default BlogPagination;

export async function generateStaticParams() {
  const getAllSlug = await getSinglePage(`content/${blog_folder}`);
  const allSlug = getAllSlug.map((item) => item.slug);
  const { pagination } = config.settings;
  const totalPages = Math.ceil(allSlug.length / pagination);
  let paths = [];

  for (let i = 1; i < totalPages; i++) {
    paths.push({
      slug: (i + 1).toString(),
    });
  }

  return paths;
}
