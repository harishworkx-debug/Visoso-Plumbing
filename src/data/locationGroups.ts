import { PARTNER_STATES } from "@/data/partnerLocations";

export interface GroupedCity {
  city: string;
  state: string;
  url: string;
}

export interface LocationGroup {
  slug: string;
  label: string;
  range: [string, string];
  cities: GroupedCity[];
}

const GROUP_DEFS: { slug: string; label: string; range: [string, string] }[] = [
  { slug: "a-b", label: "Cities A–B", range: ["A", "B"] },
  { slug: "c", label: "Cities C", range: ["C", "C"] },
  { slug: "d-f", label: "Cities D–F", range: ["D", "F"] },
  { slug: "g-h", label: "Cities G–H", range: ["G", "H"] },
  { slug: "i-l", label: "Cities I–L", range: ["I", "L"] },
  { slug: "m-n", label: "Cities M–N", range: ["M", "N"] },
  { slug: "o-p", label: "Cities O–P", range: ["O", "P"] },
  { slug: "q-s", label: "Cities Q–S", range: ["Q", "S"] },
  { slug: "t-z", label: "Cities T–Z", range: ["T", "Z"] },
];

const allCities: GroupedCity[] = PARTNER_STATES.flatMap(({ state, cities }) =>
  cities.map((c) => ({
    city: c.city,
    state,
    url: c.url,
  }))
).sort((a, b) => a.city.localeCompare(b.city));

export const LOCATION_GROUPS: LocationGroup[] = GROUP_DEFS.map((def) => {
  const [start, end] = def.range;
  const cities = allCities.filter((item) => {
    const first = item.city.trim().charAt(0).toUpperCase();
    return first >= start && first <= end;
  });
  return {
    slug: def.slug,
    label: def.label,
    range: def.range,
    cities,
  };
}).filter((group) => group.cities.length > 0);

export function getLocationGroup(slug: string): LocationGroup | undefined {
  return LOCATION_GROUPS.find((g) => g.slug === slug);
}
