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

Local admin token (only when `OPENRATE_ADMIN_TOKEN` is unset and the app is not published): `openrate-local-admin`.

## Optional billing

Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` to switch `/for-venues` from sandbox checkout to Stripe Checkout. Until then, the sandbox flow upgrades listings end to end.

## Scripts

- `npm run build` — production build and migrations
- `npm start` — serve the production build
