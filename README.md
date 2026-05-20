# CodeMarket Online

A digital marketplace for plugins, presets, and audio samples built with TanStack Start and deployed on Netlify.

## Tech Stack

- **Framework**: TanStack Start (React, SSR)
- **Styling**: Tailwind CSS v4
- **Payments**: Stripe Checkout
- **Deployment**: Netlify (with edge-optimized SSR via `@netlify/vite-plugin-tanstack-start`)

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables (create a `.env` file):
   ```
   STRIPE_SECRET_KEY=sk_test_...
   SITE_URL=http://localhost:3000
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Configuration

- **Products**: Edit `src/data/products.ts` to add or modify products.
- **Stripe**: Set `STRIPE_SECRET_KEY` in your Netlify environment variables for checkout to work. Without it, buy buttons will show as unavailable.
