import { FAQS } from "../data/site.js";

export default function Faq() {
  return (
    <section className="flush-top">
      <div className="wrap faq">
        <div className="section-head">
          <p className="eyebrow">Good to know</p>
          <h2>Questions we’re often asked</h2>
        </div>
        {FAQS.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}
