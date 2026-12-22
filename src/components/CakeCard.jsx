import CakeMedia from "./CakeMedia.jsx";

export default function CakeCard({ item, onAdd, count }) {
  return (
    <article className="card">
      <div className="card-media">
        {item.badge && <span className="badge">{item.badge}</span>}
        <CakeMedia item={item} />
        {item.sample && <span className="sample-tag">Sample image</span>}
      </div>
      <div className="card-title">
        <h3>{item.name}</h3>
        {item.price && <p className="price">from {item.price}</p>}
      </div>
      <p>{item.desc}</p>
      <div className="card-foot">
        <span className="sizes">{item.sizes.join(" · ")}</span>
        <button type="button" className={`add${count ? " in" : ""}`} onClick={() => onAdd(item.name)}>
          {count ? `In order · ${count}` : "Add to order"}
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  );
}
