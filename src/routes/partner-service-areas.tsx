import { createFileRoute } from "@tanstack/react-router";
import { PartnerAreasPage } from "@/components/content-pages";

export const Route = createFileRoute("/partner-service-areas")({
  head: () => ({
    meta: [
      { title: "Plumbing Service Area Network | Visoso Plumbing" },
      {
        name: "description",
        content:
          "Explore the Visoso Plumbing service area network: trusted local plumbing teams serving hundreds of cities across Texas, Florida, Georgia, and 34 more states.",
      },
      { property: "og:title", content: "Plumbing Service Area Network | Visoso Plumbing" },
      {
        property: "og:description",
        content: "Trusted local plumbing teams across hundreds of communities in 37 states.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.visosoplomeriaeconomica.com/partner-service-areas/",
      },
    ],
  }),
  component: PartnerAreasPage,
});
