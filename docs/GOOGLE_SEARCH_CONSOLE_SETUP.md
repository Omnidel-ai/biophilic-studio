# Google Search Console Setup

**Status:** BLOCKED — no Search Console property / DNS verification token in this repository.

## Owner actions

1. Open [Google Search Console](https://search.google.com/search-console)
2. Add property:
   - Prefer **Domain** property for future custom domain, or
   - **URL-prefix** `https://biophilic-studio.vercel.app/`
3. Verify ownership (HTML tag, DNS TXT, or Vercel domain verification)
4. Submit sitemap: `https://biophilic-studio.vercel.app/sitemap.xml`
5. Request indexing for `/` after deploy
6. Monitor Coverage, Experience, and Queries for podcast / Kolkata terms

## Site already prepared

- `robots.txt` allows crawl and points to sitemap
- Canonical + sitemap use production host only
- No `noindex` on primary page

## API reporting module

Not implemented — no OAuth client secrets present. Do not scrape SERPs. Use official Search Console UI/API after owner auth.
