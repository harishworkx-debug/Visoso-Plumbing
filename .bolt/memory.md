# Project memory

## Product intent & audience

- Multi-site plumbing local-services network ("visosoplomeriaeconomica"): root site plus per-city subdomains across many US states (VT, NH, ME, NY, MA, AZ, NV, UT, NM, CO, ID, CA, MT, WY, KY, VA, WV). Root is a hub; existing site focus is Orange County, CA.
- Root site hosts two nationwide directory pages linking all partner city sites, for SEO and internal linking.

## Brand personality & voice

- Trust-oriented local-services tone; "Plumber in [City]" link phrasing.

## Visual design & UX direction

- Vite + React.
- Directory page 1: `/partner-service-areas/` — "Our Service Area Network", partner links grouped by state as a column list, hover highlights, matches existing site components.
- Directory page 2: `/plumbing-locations/` — "Plumbing Locations Directory", intentionally different style: state cards with city "tag" buttons. Both pages cross-link; page 2 links back to the Orange County service-areas page.

## Decisions, constraints & rationale

- Partner URLs live in a dedicated data file; page components + routes added, with a visible cross-link from the existing service-areas page ("Looking outside California? …nationwide service area network").
- All pages plus partner URLs are in the generated sitemap (661 URLs total).
- Sitemap validation: apostrophes are invalid in URLs and break GSC submission; slug `thompson's-station-tennessee` was corrected to `thompsons-station-tennessee` (subdomain, route, data file).
- Dots in slugs (`st.-albans-vermont`, `sault-ste.-marie-michigan`) are hostname-valid so GSC accepts them, but user advised to verify those subdomains resolve.
- Earlier URL batches (~140 small-town links, incl. MA; none of TX/FL/GA in recent lists) integrated into the second directory page.
- **Indexing issue (GSC "Redirect error"):** site serves content only at no-slash URLs while sitemap + canonical tags used trailing-slash URLs, and slash URLs returned a 307 (temporary) redirect — Google treats this as a redirect error. Fix applied: router set to `trailingSlash: "always"` so slash URLs serve 200 directly and any redirect is permanent (308). GSC submissions must use the exact sitemap format (with trailing slash); after deploy, re-request indexing and resubmit sitemap; expect 1–2 weeks for Google to self-correct residual "Indexing requested" states.

## Open questions & assumptions

- Dotted slugs (e.g. `st.-albans-vermont`) may not resolve as real subdomains — pending user confirmation.
- Confirm full partner dataset source and consistency of total partner count; TX/FL/GA were absent from recent lists.
- Verify after deploy that slash URLs now return 200 and 308 (not 307) for no-slash variants, and that both directory pages get indexed.