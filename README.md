# UNIFY MLP frontend
`npm install`, `cp .env.example .env.local`, `npm run dev`.
Vercel env: BACKEND_URL and NEXT_PUBLIC_GOOGLE_CLIENT_ID, then redeploy.
Google Cloud: add your site URL to the OAuth client's Authorized JavaScript origins.
Backend contract: API.md.

Google: the live address is set in lib/site.ts (https://www.unifymlp.name.ng). Set GOOGLE_SITE_VERIFICATION (Search Console "HTML tag" code), redeploy, then submit /sitemap.xml.
