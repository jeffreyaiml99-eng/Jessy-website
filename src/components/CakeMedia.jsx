// Shows the real photo when an item has one, otherwise its cross-section colours.
export default function CakeMedia({ item }) {
  if (item.img) {
    return <img className="photo" src={item.img} alt={item.name} loading="lazy" />;
  }
  return (
    <div className="strata" aria-hidden="true">
      {item.strata.map(([c, f], i) => (
        <i key={i} style={{ "--c": c, "--f": f }} />
      ))}
    </div>
  );
}
