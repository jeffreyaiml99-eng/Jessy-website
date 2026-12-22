import { TESTIMONIALS } from "../data/site.js";

// Sample reviews (sample: true) appear only in the local preview (npm run dev) so the layout
// can be judged. The published site shows real customer reviews only.
export default function Testimonials() {
  const list = TESTIMONIALS.filter((t) => import.meta.env.DEV || !t.sample);
  if (!list.length) return null;
  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <div className="collection-head">
          <p className="eyebrow">Kind words</p>
          <h2>From our customers</h2>
        </div>
        <div className="review-grid">
          {list.map((t, i) => (
            <figure className="review" key={i}>
              {t.sample && <span className="review-sample">Sample review · replace with a real one</span>}
              <span className="stars" aria-label="5 out of 5">★★★★★</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption><b>{t.name}</b>{t.bake && <span> · {t.bake}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
