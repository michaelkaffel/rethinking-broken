# RethinkingBroken.com — Project Plan

---

## Site Structure

/
  home
  Hero
  Welcome (book intro + CTA)
  Testimonials (#testimonials anchor)
  More from the Author
  Upcoming Events
  Newsletter Signup
  Contact (#contact anchor)
  Footer

/shop
  /shop/book        (Paperback / Hardcover toggle)
  /shop/ebook
  /shop/audiobook

/thank-you?session_id={stripe_session_id}
  Order summary
  Download button (digital products only)

/admin (password protected)

---

## Tech Stack

| Layer | Tool | Cost |
|---|---|---|
| Framework | Next.js (App Router) | Free |
| Hosting | Netlify | Free tier |
| Payments | Stripe Checkout (hosted) | 2.9% + 30c/txn |
| Digital File Storage | Cloudflare R2 | Free (10 GB) |
| Order Storage | Supabase (Postgres) | Free tier |
| Email | Resend | Free (3,000/mo) |

Total fixed monthly cost: $0

---

## Pre-Flight Checklist

- [x] Domain transfer — Wix to Namecheap (intermediary) to Cloudflare DNS. Cloudflare manages DNS for rethinkingbroken.com. Full registrar transfer to Cloudflare available mid-August 2026 (ICANN 60-day lock).
- [x] Wix — cancel before ~Jul 16 (Business plan renewal ~$35).
- [x] Resend domain verification — orders@rethinkingbroken.com verified via Cloudflare Domain Connect. Cloudflare Email Routing configured to forward orders@ to Owl's Gmail (pending Owl's one-time verification click).
- [x] Stripe account — fresh account. 4 products + shipping rate created in live mode (copied from test mode). All Price IDs in Netlify env vars. Live webhook endpoint registered at https://rethinkingbroken.com/api/webhooks/stripe. Secret key rotated Jun 25 2026 (old key accidentally placed in NEXT_PUBLIC_ env var — rotated immediately, no unauthorized use detected).
- [x] Cloudflare R2 bucket — rethinking-broken-files created (private). Both files uploaded: rethinking-broken-ebook.pdf (2.65MB) and rethinking-broken-audiobook.zip (866MB). API token created with Object Read & Write on this bucket.
- [x] Supabase project — created under Down by the River Development org. Schema run. orders starts at 11000.
- [x] Phone number — decided: Stripe Checkout will NOT collect phone number.
- [ ] Tax awareness — digital goods have sales tax obligations in some US states. Stripe Tax can automate this but costs extra. Be aware as volume grows.

---

## SEO Migration Checklist

### Before DNS cutover
- [x] Crawl rethinkingbroken.com with Screaming Frog — skipped (small site, no legacy URL changes needed)
- [x] Add per-page metadata (title, description, OG tags) using Next.js Metadata API
- [x] app/sitemap.ts + app/robots.ts — built-in Next.js generation (no npm package needed)
- [x] No URL changes — no 301 redirects needed

### On launch
- [x] DNS switched to Vercel Jun 25 2026, then migrated to Netlify same day
- [x] Sitemap submitted to Google Search Console — https://rethinkingbroken.com/sitemap.xml — 5 pages discovered
- [x] Google Search Console property verified (Domain property via Cloudflare OAuth) under Owl's account. michaeldkaffel@gmail.com invited.
- [ ] Monitor Search Console for crawl errors 2-4 weeks post-launch

---

## Build Order

### Completed
1. Next.js project scaffold + GitHub + Vercel deploy
2. Home page — all sections built (Hero, Welcome, Testimonials, MoreFromAuthor, UpcomingEvents, NewsletterSignup, Contact, Footer)
3. Shop page — product grid with full-bleed banner, linked product cards
4. Product pages — /shop/book (with format toggle), /shop/ebook, /shop/audiobook
5. Shared components — Nav (sticky, scroll shadow, social icons hidden on mobile), Footer (privacy modal), BuyNowButton
6. Stripe — 4 products + shipping rate in dashboard, Price IDs wired to product pages, /api/checkout built and tested. Physical products collect US shipping address + $4.99 Media Mail flat rate.
7. Supabase — schema run (orders + download_tokens), /api/webhooks/stripe built and tested. Orders confirmed landing in DB on both local and deployed site. Download tokens generated for digital products.
8. Cloudflare R2 — private bucket created, both files uploaded, /api/download built and tested. Token validation, expiry check, presigned URL generation (15 min), and attachment download confirmed working.
9. Resend — lib/email.ts built and tested. sendDownloadEmail (digital) and sendShippingNotification (physical) wired into webhook handler. Sending from orders@rethinkingbroken.com (domain verified).
10. Thank-you page — /thank-you?session_id=... and /api/order built and tested. Order summary, conditional download button (digital), shipping address block (physical). Polling handles Stripe redirect/webhook race condition. 307 redirect from /api/download to R2 confirmed working end-to-end.
11. Admin panel — proxy.ts protects /admin routes. /admin/login password gate. /admin shows all orders by default, filterable by email. Shipping address visible for physical orders. Resend Download button generates fresh token + fires sendDownloadEmail for digital orders.
12. Newsletter signup — app/api/newsletter/route.ts built and tested. Accepts first name, last name, email. Server-side sanitization via lib/sanitize.ts (sanitizeEmail + sanitizeName). Adds contact to Resend audience via SDK. Confirmed working end-to-end.
13. SEO metadata + sitemap — per-page metadata exports on all public pages. app/sitemap.ts + app/robots.ts (built-in Next.js, no npm package). noindex on /thank-you and /admin/* via app/admin/layout.tsx. OG image at public/og-image.png. /shop/book split into server wrapper (page.tsx) + components/BookContent.tsx (client) to allow metadata export.
14. Final end-to-end test — all 4 product types (ebook, audiobook, paperback, hardcover) passed in Stripe test mode. middleware.ts renamed to proxy.ts. Test data cleaned. Env vars confirmed.
15. SEO audit — skipped (small site, no legacy URL changes).
16. DNS cutover Jun 25 2026 — Cloudflare DNS updated. Stripe switched to live mode. Google Search Console verified + sitemap submitted. Supabase test data wiped, order sequence reset to 11000.
17. Hosting migrated Vercel → Netlify Jun 25 2026 — Vercel Hobby plan prohibits commercial use. Netlify free tier allows commercial use. Repo connected to Netlify, all env vars migrated, SECRETS_SCAN_ENABLED=false added to suppress false positives on NEXT_PUBLIC_ vars baked into build output. Cloudflare DNS updated (apex CNAME → apex-loadbalancer.netlify.com, www CNAME → rethinking-broken.netlify.app). SSL cert provisioned via Let's Encrypt. End-to-end purchase test passed. Vercel project deleted.

### Post-Launch
- [ ] Remind Owl to click Cloudflare verification email to activate orders@rethinkingbroken.com forwarding to Gmail
- [ ] Cancel Wix Premium before ~Jul 16
- [ ] Domain registration transfer Namecheap to Cloudflare registrar (available mid-August 2026, ICANN lock)
- [ ] npm update — deferred until post-launch
- [ ] Monitor Search Console for crawl errors 2-4 weeks post-launch
- [ ] Migrate hosting Netlify → Cloudflare Workers (using @opennextjs/cloudflare adapter) — consolidates all infrastructure under Cloudflare (DNS, registrar, R2, hosting). Do after ICANN lock lifts and site is stable.
---

## Upcoming Work (as of Dec 2026)

Suggested order: finish the sale, then move the database, then move hosting. The database move fixes the current pain on its own and is easier to test while the hosting stays the same.

### 1. Audiobook sale (branch: feat/audiobook-sale-badge)
- [x] SALE badge and struck-through price on /shop and /shop/audiobook, driven by `lib/pricing.ts`
- [x] Sale price approved by Owl: $9.99 (set in `lib/pricing.ts`, branch feat/audiobook-sale)
- [ ] Create the matching Stripe Price, update `STRIPE_PRICE_AUDIOBOOK` on the host, redeploy
- [ ] When the sale ends: set `sale` back to `null` and restore the original Stripe price ID

### 2. Migrate database Supabase → Neon (Postgres)
Why: the Supabase free plan pauses the project after about a week of inactivity, so it has to be unpaused by hand. A paused project would break checkout webhooks, downloads and admin. Neon's free plan scales to zero when idle and wakes on the next query (short cold start) with no manual unpause.
- [ ] Create a Neon project (decide whose account: Michael's or Owl's)
- [ ] Run the existing schema (`orders` and `download_tokens`, see technical.md). It is plain Postgres, so it ports as is. Keep `order_number` continuing from the current max, not restarting at 11000.
- [ ] Export live data from Supabase (`pg_dump` or CSV) and import it into Neon
- [ ] Replace `@supabase/supabase-js` with `@neondatabase/serverless`, which also works on Cloudflare Workers. The 9 queries to port are in `app/api/order`, `app/api/download`, `app/api/webhooks/stripe`, `app/api/admin/orders` and `app/api/admin/resend-download`.
- [ ] Swap env vars: `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` → `DATABASE_URL`
- [ ] End-to-end test: a test-mode purchase of a digital product, the download link, and admin resend
- [ ] Update technical.md, then delete the Supabase project after a safe overlap period
- Alternative considered: Cloudflare D1 keeps everything in one Cloudflare account, but it is SQLite and would need schema and query rewrites (uuid, identity, jsonb).

### 3. Move hosting Netlify (Michael) → Cloudflare Workers (Owl's account)
- [ ] Decide what else moves to Owl's account: the DNS zone, the R2 bucket (both currently in Michael's Cloudflare account) and the domain registration
- [ ] Add the `@opennextjs/cloudflare` adapter and `wrangler.jsonc`, and confirm Next 16 support
- [ ] Check the Workers free-plan limits (3 MiB bundle and per-request CPU time). Stripe, the AWS SDK and Next may need Workers Paid ($5/mo).
- [ ] Move all env vars and secrets from Netlify to Worker secrets
- [ ] Connect the GitHub repo to Workers Builds so `main` deploys automatically
- [ ] Point the DNS records at the Worker, and confirm the Stripe webhook still reaches `/api/webhooks/stripe`
- [ ] Run an end-to-end purchase test in production for all 4 formats
- [ ] Remove the Netlify site. Update technical.md and CLAUDE.md (drop the Netlify notes and `SECRETS_SCAN_ENABLED`).

### Housekeeping
- [ ] Recover the local `.env.local`, e.g. `netlify env:list --plain --context production`. Use Stripe test keys locally.
- [ ] Add `.env.example` (variable names only) and a local setup section in CLAUDE.md
- [ ] Fix the 2 existing lint errors in `components/Nav.tsx` (`<a href="/">` → `<Link>`)
- [ ] Update the GitHub repo "About" link (still points to rethinking-broken.vercel.app)
- [ ] Review the Post-Launch list above. Check off finished items (Wix, registrar transfer, Owl's email verification) and drop anything that no longer applies.
- [ ] Upgrade Node and pin the version. Nothing in the repo pins it now: no `.nvmrc`, no `engines`, no `netlify.toml`.
  - Current state (checked Dec 8 2026): Netlify builds on Node 22.23.5, which is Netlify's default because there is no config file. Local is 22.17.0. Node 22 reaches end of life in Apr 2027, so do this before then. It is not urgent.
  - Move to Node 24 (current LTS). Add `.nvmrc` with `24` and `"engines": { "node": ">=24" }` in package.json so local and host match.
  - Bump `@types/node` from `^20` to `^24`. Run `npm run build` and do a full test purchase on a deploy preview.
  - After the move to Cloudflare Workers, the site runs on Cloudflare's own runtime (with `nodejs_compat`), and Node only matters for the build step. Still pin it so Workers Builds matches local.
- [ ] `npm update`, which has been deferred since launch. Do it together with the Node upgrade, then build and test.
