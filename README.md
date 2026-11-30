# Checkout exercise

A small checkout page for an online course platform.

Users report that the **total is sometimes wrong**, and finance has seen a few
**duplicate orders**. Your task is to look at `src/CheckoutSummary.jsx`, find
what's going wrong, and improve it. Please think aloud as you go.

## Running it

```bash
npm install
npm run dev
```

There is no real server: `src/mockApi.js` fakes the backend, so you don't need
to change it. Open the browser console to see the orders it receives.

- Courses: pick one from the dropdown.
- Coupons to try: `SAVE10`, `HALF`.
