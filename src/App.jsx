import { useState } from "react";
import CheckoutSummary from "./CheckoutSummary";

const COURSES = [
  { id: "intro-python", name: "Intro to Python" },
  { id: "data-engineering", name: "Data Engineering" },
];

export default function App() {
  const [courseId, setCourseId] = useState(COURSES[0].id);

  return (
    <main className="checkout">
      <h1>Checkout</h1>
      <p className="subtitle">Choose a course and apply a coupon before paying.</p>
      <div className="card">
        <div className="field">
          <label htmlFor="course">Course</label>
          <select id="course" value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            {COURSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <CheckoutSummary courseId={courseId} />
      </div>
    </main>
  );
}
