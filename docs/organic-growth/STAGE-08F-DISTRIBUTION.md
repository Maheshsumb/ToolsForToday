# Stage 08F distribution package

Prepared December 30, 2026 for the combined Stage 08C–08F release. This is publication copy and a sequence for review. None of the drafts below has been posted, scheduled, sent, or submitted. The three new guide links must resolve on the production site before use.

## What the data supports

Google Search Console reported 14 impressions and zero clicks for November 30–December 27, 2026. Five visible search queries led to the Metadata Remover, which received six impressions. This is a small sample. It does not establish search demand for the three new guides or predict traffic gains. Current Search Console data should be refreshed when the combined release goes live.

The public GitHub repository is currently visible and already has relevant topics including `online-tools`, `browser-tools`, `image-tools`, and `pdf-tools`. Its About description still says 12 tools. Update it to 15 at release, alongside the README change in this candidate. Do not replace the current topic set without a specific reason.

## Release sequence

| Timing | Channel | Action | Destination | Verification |
| --- | --- | --- | --- | --- |
| Release day | Website and GitHub | Verify all eight guide routes, 26 sitemap URLs, 15 tools and the corrected README; change GitHub About description to 15 tools | Site and repository | Open each destination, then read the public repository About panel |
| Days 1–3 | Existing Instagram account | Publish the three educational drafts below, one per day if they fit the existing calendar | Corresponding guide, preferably through a Story link sticker | Check caption, visible link destination and published status; do not duplicate an existing scheduled post |
| Days 3–7 | Relevant discussion | Answer a real question about one workflow with a complete helpful answer, then disclose affiliation if a tool link adds value | One directly relevant tool or guide | Read the current community rules and the actual thread first |
| After release, when the maker is available | Hacker News | Consider one Show HN submission about the working tool collection, subject to current eligibility | Homepage | Verify the account can submit, read current guidelines, and stay available to answer questions |
| Four complete weeks later | Search Console and site analytics | Compare guide and tool landing pages, search queries and referral sources against the baseline | Reports | Record date range and data source; distinguish impressions from clicks and clicks from visits |

The release sequence is relative to the actual publication day. Do not set calendar dates from this draft. Do not attach tracking query strings to these links. The site intentionally strips query strings from its own GA4 page-view payload, and other providers can still receive URLs.

## Copy ready for review

### Instagram or LinkedIn — photo metadata

**Opening text for graphic:** A photo can carry a location even when no address appears in the picture.

**Caption:** Before posting a photo of something you're selling, check its metadata and the image itself. EXIF can contain location or capture details. A caption or a visible envelope can identify a place too. ToolsForToday can inspect a supported JPG, PNG or WebP file in your browser and remove selected metadata categories. It cannot guarantee anonymity or remove individual GPS fields while retaining the rest of EXIF. Follow the check and verify the downloaded copy at https://toolsfortoday.online/guides/how-to-remove-photo-metadata/ . I maintain ToolsForToday.

**Story link sticker URL:** `https://toolsfortoday.online/guides/how-to-remove-photo-metadata/`

**Visual:** A synthetic photo of a desk and a simple checklist. If showing the tool interface, use an actual screen capture with a synthetic tagged image. Add descriptive alternative text that says the illustration compares metadata inspection with visible clues in the photo.

### Instagram or LinkedIn — extract PDF pages

**Opening text for graphic:** Printed page 1 might be the third page in your PDF.

**Caption:** A cover and contents page change the page positions you enter in a PDF tool. Count from the first thumbnail, then select the pages you need in the order you want them. For example, entering 5,2-3 makes a new PDF with page 5 first, followed by pages 2 and 3. Check the downloaded file, especially forms, links and signatures. Walk through the example at https://toolsfortoday.online/guides/how-to-extract-pages-from-pdf/ . I maintain ToolsForToday.

**Story link sticker URL:** `https://toolsfortoday.online/guides/how-to-extract-pages-from-pdf/`

**Visual:** Four numbered, synthetic document thumbnails with a cover sheet. Do not show real files or personal data.

### Instagram or LinkedIn — PDF page to JPG

**Opening text for graphic:** Is your chart too blurry in a slide?

**Caption:** When exporting a PDF page as a JPG, check resolution and image quality separately. Higher resolution gives the page more pixels; higher JPG quality can reduce compression artifacts. Neither setting can recover detail that is missing from a blurry original. Select one page for a JPG, or several for a ZIP. The walkthrough is at https://toolsfortoday.online/guides/how-to-save-pdf-page-as-jpg/ . I maintain ToolsForToday.

**Story link sticker URL:** `https://toolsfortoday.online/guides/how-to-save-pdf-page-as-jpg/`

**Visual:** A synthetic chart with a tiny label shown at two export sizes. Label the example as an illustration rather than a measured output from the tool.

### GitHub About description

`15 free, open-source browser tools for PDFs, images, text and calculations. Everyday Tools. One Simple Place.`

Keep the existing homepage URL. Verify the public About panel after changing it. The README update is included locally in this release candidate.

### Hacker News draft, if eligible

**Title:** `Show HN: ToolsForToday – 15 browser tools for PDFs, images, text and calculations`

**Comment from the maker:** I built this because I wanted common file and text tasks in one place without an account. The project is open source. The PDF and image tools process selected files in the browser, and the site documents where a conversion or metadata removal may lose information. I would value feedback on the clarity of the file-processing limits and whether the controls work well from a keyboard. The source is at https://github.com/Maheshsumb/ToolsForToday . I maintain the project and can answer questions here.

Submit the working homepage, not a guide. Check current Show HN eligibility first, since its organizers announced temporary restrictions. Do not ask for votes. If the account cannot submit or the maker cannot respond, skip this channel.

### Community response template

Answer the person's specific question first with the relevant steps and caveats. If the rules permit a link and the tool solves the stated problem, close with: “I maintain ToolsForToday. This [specific tool or guide] covers the steps above: [one direct URL].” Do not paste this template into unrelated threads, send unsolicited direct messages, or claim a community endorsement.

## Measurement record

| Measure | Baseline | Four-week review |
| --- | --- | --- |
| Google clicks, complete 28 days | 0, Nov 30–Dec 27 | Record same-length complete period |
| Google impressions, complete 28 days | 14, Nov 30–Dec 27 | Record same-length complete period |
| Three new guide search clicks | Not yet live | Record each guide separately |
| Instagram or other referral visits | Unknown | Read available analytics with consent limitations noted |
| External domains linking to the site | Unknown | Read Search Console Links and verify each relevant source |
| Published posts and referral URLs | 0 from this package | Record exact public post URL and date |

Search Console averages and counts are subject to reporting delays. An external post does not guarantee a backlink or search ranking improvement. Review the quality of visits and feedback alongside counts.

## Source and posting checks

- [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) prohibit links created primarily to manipulate search rankings. Do not buy links, exchange links at scale, or place repetitive optimized anchors.
- [GitHub topic documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics) describes how topics help people find related repositories. The relevant topics are already present here.
- [Show HN guidelines](https://news.ycombinator.com/showhn.html) require something the maker worked on and readers can try. [The current restriction notice](https://news.ycombinator.com/showlim) calls for familiarity and participation before posting.
- Reddit and other community rules change. Read the actual rules and current thread before sharing. The older [community outreach research](COMMUNITY-OUTREACH.md) is a starting list, not verified posting permission.

## Release handoff

Before distributing, deploy the combined site update, confirm the three new guide URLs and direct tool links return the expected pages, and review each caption and visual. Check the existing Metricool calendar so these posts do not conflict with scheduled content. Keep a record of every post actually published. A scheduled or pending entry is not a published post.
