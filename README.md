# Trails x Privy Embedded

This demo shows how to use Privy embedded wallets together with Trails for a smooth cross-chain flow. Users connect through Privy, see available assets, request a quote, and continue in the Trails modal to execute the route, all in a minimal interface designed for desktop and mobile.

## Quickstart

```bash
npm install
cp .env.example .env.local
npm run dev
```

Local app runs on [http://localhost:4444](http://localhost:4444).

## Privy embedded wallet setup

Set these values in `.env.local`:

- `VITE_PRIVY_APP_ID`
- `VITE_PRIVY_CLIENT_ID`
- `VITE_TRAILS_API_KEY`

Optional:

- `VITE_DEFAULT_CHAIN_ID`
- `VITE_TRAILS_API_URL` (defaults to `https://trails-api.sequence.app`)

If keys are missing, the app still runs but quote + Trails modal stay unavailable.

## Dev-test loop

```bash
npm run dev
npm run test:worker
npm run test:e2e
# or
npm run test:e2e:headed
```

Playwright screenshots are written to `test-results/`.

## Deploy

```bash
npm run build
wrangler deploy
```

Worker serves static assets from `dist/client` through the `ASSETS` binding.
