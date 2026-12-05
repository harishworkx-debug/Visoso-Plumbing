import { createFileRoute } from "@tanstack/react-router";
import { PartnerDirectoryPage } from "@/components/content-pages";

export const Route = createFileRoute("/plumbing-locations")({
  head: () => ({
    meta: [
      { title: "Plumbing Locations Directory | Visoso Plumbing" },
      {
        name: "description",
        content:
          "Directory of every Visoso Plumbing location: trusted local plumbing teams serving hundreds of cities across Texas, Florida, Georgia, and 34 more states.",
      },
      { property: "og:title", content: "Plumbing Locations Directory | Visoso Plumbing" },
      {
        property: "og:description",
        content: "Trusted local plumbing teams serving hundreds of communities across the United States.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.visosoplomeriaeconomica.com/plumbing-locations/",
      },
    ],
  }),
  component: PartnerDirectoryPage,
});
