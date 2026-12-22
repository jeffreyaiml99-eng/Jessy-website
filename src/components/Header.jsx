const LINKS = [
  ["#brownies", "Brownies"],
  ["#celebration", "Cakes"],
  ["#festive", "Plum & Rum"],
  ["#teatime", "Tea-time"],
  ["#cookies", "Cookies"],
  ["#about", "Our Story"]
];

export default function Header({ count }) {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="wordmark" href="#top">
          Healthy <em className="foil">Brownies</em>
          <small>Certified home baker</small>
        </a>
        <ul className="nav-links">
          {LINKS.map(([href, label]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <a className="btn btn-solid nav-order" href="#order">
          {count ? <>Order <span className="nav-count">{count}</span></> : "Order"}
        </a>
      </div>
    </header>
  );
}
