import { useEffect, useState } from "react";

export default function CheckoutSummary({ courseId }) {
  const [coupon, setCoupon] = useState("");
  const [quote, setQuote] = useState(null);
  const [total, setTotal] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/quote?course=${courseId}&coupon=${coupon}`)
      .then((r) => r.json())
      .then(setQuote);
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
    <>
      <input value={coupon} onChange={(e) => setCoupon(e.target.value)} />
      <p>Total: ${total / 100}</p>
      <button onClick={handlePay}>Pay</button>
    </>
  );
}
