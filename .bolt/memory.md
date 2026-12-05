# Project memory

## Product intent & audience

- Multi-site plumbing/viscosity ("visosoplomeriaeconomica") local-services network: root site plus per-city subdomains across many US states (small towns/cities in VT, NH, ME, NY, AZ, NV, UT, NM, CO, ID, CA, MT, WY, KY, VA, WV, etc.).
- Root site acts as hub; goal this turn: a directory page linking to all partner city sites, plus SEO visibility (sitemap inclusion).

## Brand personality & voice

- Standard local-services tone: trust-oriented, city-specific ("Plumber in [City]" link phrasing).

## Visual design & UX direction

- Vite + React (framework: vite-react).
- Network page at `/partner-service-areas/` titled "Our Service Area Network"; partner links grouped by state.
- Links styled with hover highlight; page styled to match the existing site design (reuse existing patterns/components).

## Decisions, constraints & rationale

- Partner URLs live in a dedicated data file; page component + route added, with a visible link from the existing service-areas page ("Looking outside California? …nationwide service area network") — existing site focus appears to be Orange County, CA.
- All partner URLs plus the new page added to the generated sitemap (660 URLs total, verified after build).
- Apostrophe in "thompson's-station-tennessee" kept verbatim per provided list; flag if slug should be "thompsons".

## Open questions & assumptions

- Correct slug for Thompson's Station, TN ("thompsons-station" vs "thompson's-station")?
- Prior turn's grouping mentions states (Texas, Florida, Georgia) not in this turn's URL list — confirm full partner dataset source and whether counts (438 partner URLs) are consistent across turns.