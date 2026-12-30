# Stage 08G search monitoring

Prepared December 30, 2026 for the combined Stage 08C–08F candidate. This sheet records observed search data before release and sets the checks for after release. No future performance is inferred from the baseline.

## Current state and sources

| Check | Observed result | Source and limit |
| --- | --- | --- |
| Live sitemap | 23 canonical URLs | Fetched production `sitemap.xml` on Dec 30. The three new guides are local and absent from this file. |
| Candidate sitemap | 26 canonical URLs | Read the local static export after Stage 08E. Includes 15 tools, eight guides, the Guides hub, homepage and Privacy Policy. |
| Submitted sitemap | One sitemap, zero errors and zero warnings | Google Search Console domain property via connected Windsor.ai account. Last submitted Oct 13; last downloaded Dec 22. The timestamp does not prove a fresh crawl of every URL. |
| Privacy Policy indexing | Excluded by `noindex` tag | Google URL Inspection last crawled the page Oct 13, when the site still used noindex. The live page returns HTTP 200. An indexing request attempted Dec 30 hit Google's daily quota, so this URL was not added to the priority queue in that session. |
| Other Stage 08B indexing requests | Eleven tool URLs accepted for priority crawl | Search Console UI confirmation from the Stage 08B work. An accepted request is not an indexed result. |
| Public GitHub About | Still says 12 tools | Public GitHub repository API on Dec 30. The candidate README says 15; update the About description when the combined release is published. |

## Complete 28-day baseline

Google Search Console Search Analytics for `sc-domain:toolsfortoday.online`, Nov 30–Dec 27, 2026. The connected reporting tool did not request unfinalized fresh data.

| Metric | Value |
| --- | ---: |
| Search clicks | 0 |
| Impressions | 14 |
| CTR | 0% |
| Average position | 62.71 |

### Pages with reported impressions

| Page | Impressions | Clicks | Average position |
| --- | ---: | ---: | ---: |
| Home | 4 | 0 | 1.75 |
| Metadata Remover | 6 | 0 | 90.83 |
| Images to PDF | 2 | 0 | 88 |
| Image compression guide | 1 | 0 | 58 |
| Resize and crop guide | 1 | 0 | 92 |

The homepage position is based on only four impressions and is not representative of broad rankings. Average positions for different pages or queries should not be averaged together without impression weighting. Five visible query rows all led to Metadata Remover and accounted for its six impressions: `free online metadata cleaner` (1), `metadata remover` (2), `metadata remover free` (1), `metadata remover online` (1), and `remove metadata online` (1). Query rows can omit low-volume or anonymized searches, so the list may be incomplete.

The connected reporting plan returned an error for Nov 2–29 because it exposes only the last 30 days. No prior-period comparison or trend conclusion is available from that source.

## Checks after the combined release

Record actual deployment date and final commit before starting these checkpoints. Use the domain property throughout. Compare complete date ranges of equal length; allow for Search Console reporting delay.

| When | Action | Record |
| --- | --- | --- |
| Release day | Verify production `sitemap.xml` has 26 unique HTTPS apex URLs; fetch the three new guides and two edited tool pages; verify canonicals, robots allowance, links and no `noindex`; inspect the public README and GitHub About text. | Deployment ID, UTC timestamp, HTTP status, actual sitemap count and any discrepancy. |
| Next available indexing window | Reinspect Privacy Policy. If Google still shows the old noindex crawl, request indexing once when the quota permits. | URL Inspection verdict, last crawl time, request acceptance or quota message. Do not report indexing merely because a request was accepted. |
| About 7 days | Review Search Console Page indexing for all 26 sitemap URLs. Inspect any excluded guide or tool individually, especially if the stated last crawl predates release. | Indexed count, each excluded URL, coverage reason and last crawl time. |
| After 28 complete days | Compare site clicks, impressions, CTR and position with the Nov 30–Dec 27 baseline. Read page and query breakdowns for the three new guides and edited tool pages. Review referral sources for any actually published Stage 08F posts. | Exact dates, source, page URL, clicks, impressions, position, post URL and referral visits where available. |
| After 56 complete days | Reassess whether the new guides attract relevant queries, whether visitors reach their tool CTA, and whether any indexing issue persists. | Findings tied to measured data; one proposed content change at a time. |

If the connected reporting plan's 30-day history still prevents an equal prior-period comparison, obtain a dated Search Console export from the owner account or mark the comparison unavailable. Do not purchase an upgrade solely to complete this report.

## Measurement rules

- Google Search Console clicks and impressions measure search results, while GA4 page views measure consenting visitors and Cloudflare analytics has its own collection and definitions. Keep these series separate.
- A guide appearing in the sitemap, passing a live test or receiving a priority crawl request does not mean Google indexed it.
- Record the date range and query/page filters with each observation. Do not infer a sitewide issue from one page or one day.
- Do not use self-created links, purchased placements, bulk exchanges or forum posts made solely for ranking manipulation. Record a backlink only after verifying the external public page actually links to the site.
- Keep credentials, tool input text, filenames and personal files out of monitoring notes and promotional examples.

## Release decision record

Stage 08G can prepare measurements before publication, but search response to the candidate cannot be measured yet. The combined candidate has 26 exported sitemap URLs. The existing baseline is 0 clicks and 14 impressions over the stated period. The Privacy Policy needs a fresh Google inspection after the daily quota resets. The release owner should verify the candidate and production deployment before the first post from [Stage 08F](STAGE-08F-DISTRIBUTION.md) is published.
