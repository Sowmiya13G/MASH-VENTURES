
import type { Metadata } from "next";
import { SITE, absoluteUrl, sameAsLinks } from "./site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  noindex?: boolean;
};

/** Builds consistent per-page metadata: canonical, Open Graph and Twitter. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
  noindex,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? "/mash-ventures-banner.jpg";
  const fullTitle = title.includes(SITE.name)
    ? title
    : `${title} | ${SITE.name}`;

  return {
    metadataBase: new URL(SITE.url),

    title: { absolute: fullTitle },
    description,

    // Use page-specific keywords only when provided.
    ...(keywords?.length ? { keywords } : {}),

    alternates: {
      canonical: url,
    },

    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },

    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.name} robotic character experiences`,
          type: "image/jpeg",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/**
 * Main business identity.
 * The same @id is referenced by website and service schemas.
 */
export function organizationJsonLd() {
  const sameAs = sameAsLinks();

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EntertainmentBusiness"],

    "@id": `${SITE.url}/#organization`,

    name: SITE.name,
    alternateName: SITE.alternateNames,
    legalName: SITE.name,

    telephone: "+91 90034 90627",
    email: SITE.email,
    url: SITE.url,

    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/mash-logo-transparent.png"),
      width: 962,
      height: 302,
    },

    image: absoluteUrl("/mash-ventures-banner.jpg"),

    slogan: `${SITE.taglinePrimary} ${SITE.taglineSecondary}`,

    description: SITE.description,

    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 2/147, Gangai Amman Kovil Street, near Indian Petrol Bunk, J J Nagar",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },

    hasMap: SITE.mapsUrl,

    areaServed: [
      {
        "@type": "City",
        name: "Chennai",
      },
      {
        "@type": "City",
        name: "Kanchipuram",
      },
      {
        "@type": "AdministrativeArea",
        name: "Tamil Nadu",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],

    knowsAbout: [
      "Robotic character appearances",
      "Robot entertainment for events",
      "Corporate event entertainment",
      "Brand activations",
      "Shopping mall experiences",
      "Wedding and celebration entertainment",
      "College fests and exhibitions",
      "QR registration solutions",
      "EDM designing for event registrations",
    ],

    ...(sameAs.length ? { sameAs } : {}),

    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        url: absoluteUrl("/contact"),
        areaServed: "IN",
        availableLanguage: ["English", "Tamil", "Hindi"],
      },
    ],
  };
}

/** Main website identity linked to the organization. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",

    "@id": `${SITE.url}/#website`,

    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    description: SITE.description,
    inLanguage: "en-IN",

    publisher: {
      "@id": `${SITE.url}/#organization`,
    },
  };
}

/** Breadcrumb navigation structured data. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Individual service structured data. */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",

    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),

    provider: {
      "@id": `${SITE.url}/#organization`,
    },

    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

/** FAQ structured data. */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",

    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,

      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

/** Collection structured data. */
export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",

    name,

    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
