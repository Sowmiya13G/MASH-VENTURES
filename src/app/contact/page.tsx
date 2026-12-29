import type { Metadata } from "next";
import BookingSection from "@/components/sections/BookingSection";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Book a Robot | Contact MASH VENTURES Chennai",
  description:
    "Book a MASH VENTURES robot character on WhatsApp, email, LinkedIn or Instagram. Based in Alathur, Kanchipuram near Chennai, performing across India.",
  path: "/contact",
  keywords: ["Contact MASH VENTURES", "MASH VENTURES Chennai", "Book robot Chennai"],
});

export default function ContactPage() {
  return (
    <>
      <div className="pt-16">
        <BookingSection asPage />
      </div>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact MASH VENTURES",
            url: `${SITE.url}/contact`,
            about: { "@id": `${SITE.url}/#organization` },
          },
        ]}
      />
    </>
  );
}
