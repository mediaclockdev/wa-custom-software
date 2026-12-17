const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // One canonical host: send www to the non-www domain with a permanent redirect,
  // so Google only indexes https://wasoftwaredevelopment.com.au (matches canonical,
  // sitemap and schema URLs, which come from config.site.base_url).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.wasoftwaredevelopment.com.au" }],
        destination: "https://wasoftwaredevelopment.com.au/:path*",
        permanent: true,
      },
      // Page 1 of the blog is /posts; old removed page now lives at /web-design.
      { source: "/posts/page/1", destination: "/posts", permanent: true },
      { source: "/web-design-perth", destination: "/web-design", permanent: true },
    ];
  },
};

module.exports = nextConfig;
