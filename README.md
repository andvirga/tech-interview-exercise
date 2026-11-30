# Checkout exercise

A small checkout page for an online course platform.

Users report that the **total is sometimes wrong**, and finance has seen a few
**duplicate orders**. Your task is to look at `src/CheckoutSummary.jsx`, find
what's going wrong, and improve it. Please think aloud as you go.

## Running it

### GitHub Codespaces

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/andvirga/tech-interview-exercise?quickstart=1)

Click the badge (or **Code → Codespaces → Create codespace on main**). The
codespace installs dependencies, starts the dev server, and opens the app in a
preview tab. If the preview doesn't open, use the **Ports** panel and open
port 5173.

### Locally

```bash
npm install
npm run dev
```

There is no real server: `src/mockApi.js` fakes the backend, so you don't need
to change it. Open the browser console to see the orders it receives.

- Courses: pick one from the dropdown.
- Coupons to try: `SAVE10`, `HALF`.
