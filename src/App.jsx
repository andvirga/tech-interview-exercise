import { useState } from "react";
import CheckoutSummary from "./CheckoutSummary";

const COURSES = [
  { id: "intro-python", name: "Intro to Python" },
  { id: "data-engineering", name: "Data Engineering" },
];

export default function App() {
  const [courseId, setCourseId] = useState(COURSES[0].id);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 480, margin: "40px auto" }}>
      <h1>Checkout</h1>
      <label>
        Course:{" "}
        <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          {COURSES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <CheckoutSummary courseId={courseId} />
    </main>
  );
}
