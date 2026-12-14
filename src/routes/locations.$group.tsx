import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import anaheimImage from "@/assets/loc-anaheim.jpg";
import { PageHero } from "@/components/blocks";
import { CallBtn, FinalCTA, Section } from "@/components/site";
import { getLocationGroup, LOCATION_GROUPS } from "@/data/locationGroups";

export const Route = createFileRoute("/locations/$group")({
  head: ({ params }) => {
    const group = getLocationGroup(params.group);
    const title = group
      ? `${group.label} Plumbing Locations | Visoso Plumbing`
      : "Plumbing Locations | Visoso Plumbing";
    const description = group
      ? `Browse local plumbing teams for ${group.label} (${group.cities.length} cities) in the Visoso Plumbing service network.`
      : "Browse local plumbing teams in the Visoso Plumbing service network.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
      links: [
        {
          rel: "canonical",
          href: `https://www.visosoplomeriaeconomica.com/locations/${params.group}/`,
        },
      ],
    };
  },
  component: LocationGroupPage,
});

function LocationGroupPage() {
  const { group: groupSlug } = Route.useParams();
  const group = getLocationGroup(groupSlug);

  if (!group) {
    return (
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold">Location Group Not Found</h1>
          <p className="mt-4 text-muted-foreground">
            Please select a valid city group from our service area directory.
          </p>
          <div className="mt-6">
            <Link
              to="/plumbing-locations"
              className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Plumbing Locations
            </Link>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Service Area Directory"
        title={group.label}
        sub={`Serving ${group.cities.length} communities in this alphabetical group. Select your city below to connect with your local plumbing team.`}
        image={anaheimImage}
        imageAlt={`${group.label} plumbing service locations`}
      >
        <CallBtn />
      </PageHero>

      <Section className="!py-6 bg-surface border-b border-border">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/plumbing-locations"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> All Location Groups
          </Link>
          <div className="flex flex-wrap gap-2">
            {LOCATION_GROUPS.map((g) => (
              <Link
                key={g.slug}
                to="/locations/$group"
                params={{ group: g.slug }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  g.slug === group.slug
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {group.cities.map((loc) => (
            <a
              key={`${loc.state}-${loc.city}-${loc.url}`}
              href={loc.url}
              className="group flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary"
            >
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-bold text-foreground group-hover:text-primary">
                    Plumber in {loc.city}
                  </p>
                  <p className="text-xs text-muted-foreground">{loc.state}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </a>
          ))}
        </div>
      </Section>

      <FinalCTA title="Need A Local Plumber Today?" />
    </>
  );
}
