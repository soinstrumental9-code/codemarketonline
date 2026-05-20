# AGENTS.md

This document describes the CodeMarket Online project for AI agents and developers.

## Project Overview

A digital marketplace for plugins, presets, and audio samples. Built with TanStack Start (React SSR) and deployed on Netlify. Payments are handled by Stripe Checkout. The UI is in Portuguese (Brazil).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 |
| Payments | Stripe Checkout |
| Language | TypeScript 5 (strict) |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   ├── favicon.ico
│   └── placeholder.png          # Default product image
├── src/
│   ├── components/
│   │   └── BuyButton.tsx        # Stripe checkout trigger; shows "Indisponível" if Stripe not configured
│   ├── data/
│   │   └── products.ts          # Product catalog — add/edit products here
│   ├── lib/
│   │   └── stripe.ts            # Server functions: getStripeEnabled, createCheckoutSession
│   ├── routes/
│   │   ├── __root.tsx           # Root layout: header, nav, footer
│   │   ├── index.tsx            # Product grid with category filter tabs
│   │   ├── checkout/
│   │   │   ├── success.tsx      # Post-payment success page (PT)
│   │   │   └── cancel.tsx       # Cancelled payment page (PT)
│   │   └── products/
│   │       └── $productId.tsx   # Product detail page with full description + BuyButton
│   ├── router.tsx               # TanStack Router configuration
│   └── styles.css               # Tailwind CSS import
├── netlify.toml                 # Build config
├── vite.config.ts               # Vite + TanStack + Netlify plugins
└── tsconfig.json
```

## Key Concepts

### Products

Products are defined in `src/data/products.ts`. Each product has:
- `id`: unique number
- `name`, `description`, `shortDescription`
- `price`: USD (integer, e.g. `25` = $25)
- `image`: path under `/public/`
- `category`: `'plugin' | 'preset' | 'sample'`

### Routing

TanStack Router with file-based routes. The home page (`/`) accepts a `?category=` search param for filtering. Product detail pages live at `/products/:productId`.

### Stripe Checkout

`createCheckoutSession` is a TanStack server function in `src/lib/stripe.ts`. It reads `STRIPE_SECRET_KEY` from environment variables. Without the key, `BuyButton` renders as disabled. Prices are stored as USD integers and multiplied by 100 when sent to Stripe.

## Conventions

- Tailwind utilities only — no CSS modules or custom CSS beyond the global import
- Brand colors: `#0a3d62` (dark blue, header/footer/prices), `#1e90ff` (accent blue, buttons/nav)
- All user-facing text is in Portuguese (Brazil)
- `@/` path alias maps to `src/`

## Environment Variables

```
STRIPE_SECRET_KEY=sk_...   # Required for checkout (Stripe secret key)
SITE_URL=https://...       # Used to build redirect URLs for Stripe
```
