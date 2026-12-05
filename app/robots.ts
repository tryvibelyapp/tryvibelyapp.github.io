import type { MetadataRoute } from "next";

// robots.txt: every page may be crawled, and where the sitemap is.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://tryvibely.app/sitemap.xml",
  };
}
