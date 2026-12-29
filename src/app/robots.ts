
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const vercelEnv = process.env.VERCEL_ENV;

  // Protect preview deployments from search indexing.
  // For non-Vercel deployments, fall back to NODE_ENV.
  const isProduction =
    vercelEnv !== undefined
      ? vercelEnv === "production"
      : process.env.NODE_ENV === "production";

  if (!isProduction) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
      ],
    },

    sitemap: `${SITE.url.replace(/\/+$/, "")}/sitemap.xml`,
  };
}

