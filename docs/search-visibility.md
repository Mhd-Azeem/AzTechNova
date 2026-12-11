# Search visibility release notes

Baseline checked on 11 December 2026 against b48d279df447a3ee493cd3c33fac539ef94f961d. Cloudflare served the homepage, including the package prices, enquiry fields and portfolio concepts. Source inventory includes a homepage, privacy policy and custom 404. The sitemap contained the first two. The homepage already had a canonical, social previews, a Google ownership token and Organization markup. Its Organization markup claimed worldwide coverage without supporting service-area details. robots.txt allowed all agents.

This change adds two static guides, updates the homepage and expands the canonical sitemap to four entries. The existing enquiry is a draft opened in an email app. Existing pricing and privacy scripts are outside this change.

## Publication and verification

- Confirm the Pages project is linked to this repository, with `main` as the production branch and `site` as the static output. Verify the production deployment SHA after releasing.
- Check status and canonical for each sitemap URL, a missing route, and slashless and index.html variants. Check crawler access in Cloudflare and confirm ownership in [Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters). Submit the sitemap from each verified property.
- Submit only changed public URLs using [IndexNow](https://www.indexnow.org/documentation) once [the public key file](https://aztechnova.pages.dev/978aa5dea26042bf9a8bb17bcea2e247.txt) and URLs are live. POST JSON to `https://api.indexnow.org/indexnow` with `host: aztechnova.pages.dev`, `key: 978aa5dea26042bf9a8bb17bcea2e247`, `keyLocation: https://aztechnova.pages.dev/978aa5dea26042bf9a8bb17bcea2e247.txt` and `urlList` containing the changed canonical URLs. Record the response and date. A successful submission records receipt only.
- Keep the prior Cloudflare deployment available. If necessary roll back in Pages and revert the release commit in GitHub for subsequent builds.

## Monthly monitoring

Copy this table into each dated report. Record the comparison period, country and device filters and the exact query.

| Date and period | Platform | Metric or exact query | Previous | Current | Evidence URL | Next action |
| --- | --- | --- | --- | --- | --- | --- |
| | Google and Bing | Indexed canonical routes, coverage and exclusions | | | | |
| | Google and Bing | Impressions, clicks, CTR and queries | | | | |
| | Search and AI platforms | Exact branded and unbranded queries, mentions and citations | | | | |
| | Cloudflare and analytics if available | Crawl blocks, errors and consented referral traffic | | | | |
| | Lighthouse mobile and desktop | Performance, accessibility, LCP and CLS | | | | |
| | Site | Pricing, contact, links, portfolio permissions and content updates | | | | |

Branded query `"AZ TechNova" aztechnova.pages.dev` returned no matching page in the available web retrieval on 11 December. The non-brand query `web design Sri Lanka Kandy landing page Rs 9999 pricing web design` surfaced [Nil Veralu](https://nilveralu.com/pricing.html) (four-page offer advertised at LKR 9,998) and [Engage Lanka](https://engagelanka.com/web-design) (Kandy packages). These are retrieval observations rather than direct engine ranking measurements. Compare scope, handover, revision terms and ongoing costs when monitoring competitors.

## External profiles

Google Business Profile requires in-person customer contact under its [eligibility rules](https://support.google.com/business/answer/13763036). Check service-area eligibility before registration. [KIIK](https://www.kiik.lk/about) advertises a free listing. Verify online-service eligibility, required address fields and duplicates before submission. Prioritize relevant partners and client-approved attribution with clear reader value.

Profile copy for Facebook, LinkedIn or directories:

> AZ TechNova is an independent web design studio serving Kandy and Sri Lanka. We build portfolio websites, business landing pages and advertising websites. Business landing pages are LKR 9,999 for the listed scope, with five revision rounds and source-file and account handover. https://aztechnova.pages.dev/

To request a relevant mention, share the website and the specific service guide that helps the recipient's audience. Ask for attribution only after client consent. Avoid reciprocal link requirements and paid links.

## References

- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google search documentation updates](https://developers.google.com/search/updates)
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- [Cloudflare verified bot reference](https://developers.cloudflare.com/ai-crawl-control/reference/bots/)
- [Cloudflare Pages route behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)

## Account checks on 11 December 2026

- Google Search Console showed 3 web search clicks, 1 indexed page and no Core Web Vitals data in Overview. The existing sitemap row said “Couldn't fetch” with 0 discovered pages. The live XML loaded in the browser. Google confirmed receipt when the existing URL was resubmitted. Recheck the fetch result and discovered count after processing.
- The [Facebook page](https://www.facebook.com/profile.php?id=61596580472028) lists the correct site and email. Its public phone differs from the approved +94 71 897 8193 and its bio advertises a broader service mix. The available Facebook identity did not offer AZ TechNova Page management. Use the profile copy above and the approved phone with an account that manages the page.
- Cloudflare Workers & Pages did not list AZ TechNova under the two available accounts. The production project and Git linkage remain unverified.
