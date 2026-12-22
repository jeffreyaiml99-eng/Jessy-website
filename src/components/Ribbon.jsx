import { ITEMS } from "../data/site.js";

// Scrolling strip of the signature brownies.
export default function Ribbon() {
  const names = ITEMS.filter((i) => i.cat === "brownies").map((i) => i.name);
  const loop = [...names, ...names, ...names, ...names];
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track">
        {loop.map((n, i) => <span key={i}>{n}</span>)}
      </div>
    </div>
  );
}
