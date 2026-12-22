# OpenRate Venues

Anonymous, transparent-pricing wedding and private-event venue directory. Every listing shows starting prices, Saturday peak vs. off-peak ranges, guest capacity, and BYO catering/bar policies.

Placeholder domain: `openratevenues.com`.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Postgres on the published host (`DATABASE_URL`)
- PGlite locally when `DATABASE_URL` is unset

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Admin sign-in uses the `OPENRATE_ADMIN_TOKEN` environment variable.

Verified venue listings live in `data/verified-listings.csv`. On startup, leftover sample rows are removed and those verified listings are inserted if they are not already present.

## Optional billing

Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` to switch `/for-venues` from preview checkout to Stripe Checkout. Until then, preview checkout saves the upgrade request and an admin can apply the tier from `/admin`.

## Scripts

- `npm run build` — production build and migrations
- `npm start` — serve the production build
