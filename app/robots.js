// Generates /robots.txt per environment.
// Staging/preview deployments block all crawlers; production keeps the normal rules.
export default function robots() {
  if (process.env.VERCEL_ENV === "preview") {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
  };
}
