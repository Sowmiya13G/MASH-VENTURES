
import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";
import { availableCharacters } from "@/data/characters";
import { experiences } from "@/data/experiences";

type SitemapEntry = MetadataRoute.Sitemap[number];

const SITE_URL = SITE.url.replace(/\/+$/, "");

// Use a genuine content update date.
// Do not silently replace an invalid date with today's date.
const parsedDate = new Date(SITE.contentUpdated);

const LAST_MODIFIED =
  Number.isNaN(parsedDate.getTime())
    ? undefined
    : parsedDate;

function createEntry(
  path: string,
  priority: number,
  changeFrequency: SitemapEntry["changeFrequency"],
  images?: string[],
): SitemapEntry {
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/+/, "")}`;

  return {
    url: `${SITE_URL}${normalizedPath}`,

    ...(LAST_MODIFIED
      ? { lastModified: LAST_MODIFIED }
      : {}),

    changeFrequency,
    priority,

    ...(images?.length
      ? {
          images: images.map(
            (image) =>
              `${SITE_URL}/${image.replace(/^\/+/, "")}`
          ),
        }
      : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage
    createEntry(
      "/",
      1,
      "weekly",
      ["/mash-ventures-banner.jpg"]
    ),

    // Characters
    createEntry(
      "/characters",
      0.9,
      "weekly"
    ),

    ...availableCharacters.map((character) =>
      createEntry(
        `/characters/${character.slug}`,
        0.8,
        "monthly"
      )
    ),

    // Experiences
    createEntry(
      "/experiences",
      0.9,
      "weekly",
      ["/event-mall.jpg"]
    ),

    ...experiences.map((experience) =>
      createEntry(
        `/experiences/${experience.slug}`,
        experience.slug === "corporate-experiences"
          ? 0.9
          : 0.8,
        "monthly"
      )
    ),

    // Company pages
    createEntry(
      "/about",
      0.6,
      "monthly",
      ["/founder-portrait.jpg"]
    ),

    createEntry(
      "/contact",
      0.7,
      "monthly"
    ),
  ];
}
