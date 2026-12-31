import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const vercelEnv = process.env.VERCEL_ENV;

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
    rules: [
      // Google, Bing and other search engines
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Preserve your existing Gemini grounding and training restriction
      {
        userAgent: "Google-Extended",
        disallow: "/",
      },

      // AI training opt-out signal
      {
        userAgent: "__usage_ai-training",
        disallow: "/",
      },
    ],

    sitemap: `${SITE.url.replace(/\/+$/, "")}/sitemap.xml`,
  };
}
