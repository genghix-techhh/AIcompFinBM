# AIcompFinBM — Institutional AI Compute Financial Benchmark Platform

Production **Next.js 15 (App Router)** full-stack platform for **AIcompFinBM.com**, delivering daily GPU & LLM token price indices (`CompIndex™`), 36-month GPU forward curves, hardware verification (`CompMark™`), predictive regional spreads (`CompPriceIQ™`), data center & ESG underwriting (`CompSiteIQ™` & `CompCarbon™`), and **Stripe** subscription + one-time dataset checkout.

## Tech Stack
- **Framework:** Next.js 15 (App Router, `src/` directory, React Server Components + isolated Client Components)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + `Plus_Jakarta_Sans` & `JetBrains_Mono` (`tabular-nums`)
- **Payments:** Official `stripe` Node SDK (dynamic `price_data` Checkout Sessions, 7-day Pro trial, raw-body Webhooks, Customer Billing Portal)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set your Stripe keys:
   ```bash
   cp .env.example .env.local
   ```
   Required for live Stripe Checkout:
   - `NEXT_PUBLIC_APP_URL=http://localhost:3000`
   - `STRIPE_SECRET_KEY=sk_test_...`
   - `STRIPE_WEBHOOK_SECRET=whsec_...`

   *(If `STRIPE_SECRET_KEY` is omitted, the UI renders cleanly and displays an inline configuration guide instead of throwing unhandled errors.)*

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Test Stripe Webhooks locally with Stripe CLI:**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
   Copy the `whsec_...` signing secret printed by `stripe listen` into `STRIPE_WEBHOOK_SECRET` in `.env.local`.

## Production Verification
```bash
npx tsc --noEmit
npm run build
```
