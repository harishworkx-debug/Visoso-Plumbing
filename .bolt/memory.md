# Project memory

## Product intent & audience

- Multi-site plumbing ("visosoplomeriaeconomica") local-services network: root site plus per-city subdomains across many US states (VT, NH, ME, NY, MA, AZ, NV, UT, NM, CO, ID, CA, MT, WY, KY, VA, WV). Root site is a hub; existing site focus is Orange County, CA.
- Root site now hosts two nationwide directory pages linking all partner city sites, for SEO and internal linking.

## Brand personality & voice

- Trust-oriented local-services tone; "Plumber in [City]" link phrasing.

## Visual design & UX direction

- Vite + React.
- Directory page 1: `/partner-service-areas/` — "Our Service Area Network", partner links grouped by state as a column list, hover highlights, matches existing site components.
- Directory page 2: `/plumbing-locations/` — "Plumbing Locations Directory", intentionally different style: state cards with city "tag" buttons. Both pages cross-link; page 2 links back to the Orange County service-areas page.

## Decisions, constraints & rationale

- Partner URLs live in a dedicated data file; page components + routes added, with a visible cross-link from the existing service-areas page ("Looking outside California? …nationwide service area network").
- Both directory pages plus all partner URLs are in the generated sitemap (661 URLs total, verified after build).
- Apostrophe in "thompson's-station-tennessee" kept verbatim per provided list; flagged for confirmation.
- This turn's URL batch (~140 links, mostly small towns, incl. MA and first list contains none of TX/FL/GA) was integrated into the second page's directory.

## Open questions & assumptions

- Correct slug for Thompson's Station, TN ("thompsons-station" vs "thompson's-station")?
- Confirm full partner dataset source and whether total partner count (438 URLs) is consistent across turns; earlier grouping mentioned TX/FL/GA not present in recent lists.