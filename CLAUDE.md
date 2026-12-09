# CLAUDE.md

Official site and store for *Rethinking Broken*, a book by Owl (Owl Medicine). It sells four formats: paperback, hardcover, eBook PDF and audiobook ZIP. Live at https://rethinkingbroken.com.

**Read `docs/technical.md` before touching checkout, webhooks, downloads, admin or SEO.** It covers the architecture, the purchase flows, the Supabase schema, the env vars and a long list of gotchas. `docs/plan.md` holds the build history and the post-launch to-dos. When you change how something works, update those docs too.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind v4 (CSS-first config in `app/globals.css`; there is no `tailwind.config`)
- Stripe Checkout (hosted, live mode), Supabase (orders and download tokens), Cloudflare R2 (private files served through presigned URLs), Resend (email and newsletter audience)
- Hosted on **Netlify**, confirmed from the live response headers in Dec 2026. Netlify deploys `main` automatically and holds the env vars. It moved off Vercel because Vercel Hobby forbids commercial use. Cloudflare provides DNS only (grey cloud) and R2. A move to Cloudflare Workers via `@opennextjs/cloudflare` is planned but not done; there is no wrangler config in the repo.

## Commands

```bash
npm run dev     # localhost:3000
npm run lint
npm run build   # run this before you call a change done; there are no tests
```

Secrets live in `.env.local`, which is gitignored and never committed. The full list of variables is in `docs/technical.md`.

## Layout

- `app/page.tsx` is the home page, built from section components in `components/` (Hero, Welcome, Testimonials, MoreFromAuthor, UpcomingEvents, NewsletterSignup, Contact, Footer).
- `app/shop/page.tsx` is the product grid. Product data is a hardcoded `products` array.
- `app/shop/{book,ebook,audiobook}/page.tsx` are the product pages. The book page is a server wrapper that exports metadata, around `components/BookContent.tsx`, a client component with the paperback/hardcover toggle.
- `components/BuyNowButton.tsx` POSTs `{ priceId }` to `/api/checkout` and redirects to Stripe.
- `app/api/*` holds checkout, the Stripe webhook, order lookup, downloads, the newsletter and the admin routes.
- `proxy.ts` guards `/admin` and `/api/admin` with the `admin_token` cookie. Next 16 renamed `middleware.ts` to `proxy.ts`.
- `lib/email.ts` holds the Resend templates and `lib/sanitize.ts` holds input sanitization.

## Conventions

- Arrow-function components with a default export at the bottom. Single quotes in JSX classNames. 4-space indent.
- Use the `@/` path alias (repo root).
- Theme tokens are in `app/globals.css` `@theme`: `brand-dark-red`, `brand-yellow`, `brand-red`, `text-light`, `text-gold`, `bg-deep`. Use `font-heading` (Cinzel) and `font-body` (Lato). Pages use the `speckled` background div.
- Escape apostrophes and quotes in JSX text (`&apos;`, `&quot;`); ESLint enforces this.

## Gotchas specific to editing

- **The audiobook price lives in `lib/pricing.ts`.** Every display of it reads from that file: the shop grid, the product page, the meta and OG descriptions, and the JSON-LD. Set `sale` to show the SALE badge and the struck-through price, and set it back to `null` to end the sale. `components/PriceTag.tsx` and `components/SaleBadge.tsx` render them.
- **The other formats still have hardcoded display prices in several places.** Stripe is the real price. To change one of those prices, update every spot:
  - the `products` array in `app/shop/page.tsx`
  - the visible price on the product page
  - the `metadata.description` and `openGraph.description` strings
  - `offers.price` in the product page's JSON-LD (`productJsonLd`)
  - `formats` in `components/BookContent.tsx` for the paperback and hardcover
- Sales and discounts: checkout sets `allow_promotion_codes: true`, so Stripe promotion codes work with no code change. Changing the charged price means a new Stripe Price and a new `STRIPE_PRICE_*` env var on the host. `/api/checkout` accepts only price IDs that match those env vars.
- The ebook and audiobook pages are server components and read `STRIPE_PRICE_*` directly. The book page is a client component and needs the `NEXT_PUBLIC_STRIPE_PRICE_*` versions. Never put secret keys in `NEXT_PUBLIC_` vars.
- `metadata` exports are silently ignored in client components. Keep metadata in a server `page.tsx` wrapper.
- The webhook is the source of truth for orders, tokens and emails. The thank-you page only reads.
- The 827 MB audiobook is never proxied through the app. `/api/download` redirects to an R2 presigned URL.

## Git

- `main` deploys to production. Work on `feat/*` branches and merge through PRs.
