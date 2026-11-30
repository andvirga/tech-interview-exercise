// Fake backend so the app runs without a server.
// You don't need to change this file.
//
//   GET  /api/quote?course=<id>&coupon=<code>  -> { price, discount } in cents
//   POST /api/orders  { ... }                  -> { id }
//
// Valid coupons: SAVE10, HALF

const COURSES = {
  "intro-python": 9900,
  "data-engineering": 14900,
};

const COUPONS = {
  SAVE10: (price) => Math.round(price * 0.1),
  HALF: (price) => Math.round(price * 0.5),
};

const orders = [];

const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const t = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });

const realFetch = window.fetch.bind(window);

window.fetch = async (input, opts = {}) => {
  const url = new URL(typeof input === "string" ? input : input.url, location.origin);

  if (url.pathname === "/api/quote") {
    // Network latency varies, like in production.
    await sleep(200 + Math.random() * 1500, opts.signal);
    const price = COURSES[url.searchParams.get("course")];
    if (price == null) return Response.json({ error: "Unknown course" }, { status: 404 });
    const applyCoupon = COUPONS[url.searchParams.get("coupon")];
    return Response.json({ price, discount: applyCoupon ? applyCoupon(price) : 0 });
  }

  if (url.pathname === "/api/orders" && (opts.method || "GET").toUpperCase() === "POST") {
    await sleep(800, opts.signal);
    const body = JSON.parse(opts.body || "{}");
    orders.push(body);
    console.log(`[api] Order #${orders.length} created`, body);
    console.log(`[api] Total orders: ${orders.length}`);
    return Response.json({ id: orders.length }, { status: 201 });
  }

  return realFetch(input, opts);
};
