import type { MetadataRoute } from "next";

/** Search engines may index the site, but not the owner sign-in or the API. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/owner", "/api/"] } };
}
