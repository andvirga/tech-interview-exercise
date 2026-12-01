import { useEffect, useState } from "react";

export default function CheckoutSummary({ courseId }) {
  const [coupon, setCoupon] = useState("");
  const [quote, setQuote] = useState(null);
  const [total, setTotal] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ course: courseId, coupon });

    const loadQuote = async () => {
      const res = await fetch(`/api/quote?${params}`, { signal: controller.signal });
      setQuote(await res.json());
    };

    loadQuote();
  }, [coupon]);

  useEffect(() => {
    if (quote) setTotal(quote.price - quote.discount);
  }, [quote]);

  async function handlePay() {
    setSubmitting(true);
    await fetch("/api/orders", {
      method: "POST",
      body: JSON.stringify({ courseId, coupon, total }),
    });
    setSubmitting(false);
  }

  return (
    <section className="summary">
      <div className="field">
        <label htmlFor="coupon">Coupon code</label>
        <input
          id="coupon"
          placeholder="e.g. SAVE10"
          aria-describedby="coupon-hint"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <p id="coupon-hint" className="hint">
          Try SAVE10 or HALF.
        </p>
      </div>
      <div className="total">
        <span>Total</span>
        <strong>${total / 100}</strong>
      </div>
      <button className="pay" onClick={handlePay}>
        Pay
      </button>
    </section>
  );
}
