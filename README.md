# Paystack One-Time Payment Test

A simple Next.js application for testing Paystack one-time payments.

## Quick Setup

1. **Add your test key to `.env.local`:**
```bash
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_your_key_here
```

2. **Install and run:**
```bash
yarn install
yarn dev
```

3. **Test payments:**
- Open http://localhost:3000/pricing
- Use test card: **4084084084084081**
- Any future expiry date (e.g., 12/25)
- Any 3-digit CVV (e.g., 123)

## Test Cards

| Card Number | Result |
|-------------|---------|
| 4084084084084081 | ✅ Successful |
| 4084084084084085 | ❌ Insufficient funds |
| 4084084084084086 | ❌ Declined |

## Files Structure

```
├── app/
│   ├── pricing/page.tsx     # Pricing page
│   ├── layout.tsx           # App layout
│   └── globals.css          # Styles
├── components/
│   └── Pricing.tsx          # Main pricing component
└── lib/
    └── paystack.ts          # Paystack service
```

That's it! Simple one-time payment testing with Paystack.
