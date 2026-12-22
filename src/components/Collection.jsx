import { CATS, ITEMS } from "../data/site.js";
import CakeCard from "./CakeCard.jsx";

// One menu section (brownies, celebration cakes, ...) with its own heading.
export default function Collection({ cat, onAdd, countOf }) {
  const c = CATS.find((x) => x.id === cat);
  const list = ITEMS.filter((i) => i.cat === cat);
  return (
    <section id={cat} className={`collection collection-${cat}`}>
      <div className="wrap">
        <div className="collection-head">
          <p className="eyebrow">{c.label}</p>
          <h2>{c.id === "brownies" ? <>The <em className="foil">signature</em> brownies</> : c.title}</h2>
          <p className="lede">{c.blurb}</p>
          <p className="swipe-hint" aria-hidden="true">Swipe to see all {list.length} →</p>
        </div>
        <div className="grid">
          {list.map((item) => (
            <CakeCard key={item.name} item={item} onAdd={onAdd} count={countOf(item.name)} />
          ))}
        </div>
      </div>
    </section>
  );
}
