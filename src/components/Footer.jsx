import { BRAND, mapsLink, waLink } from "../data/site.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="wordmark" href="#top">Healthy <em className="foil">Brownies</em></a>
            <p className="foot-blurb">Certified home baker. Custom cakes, cupcakes, brownies and cookies, made to order with {BRAND.noticeDays} days’ notice.</p>
          </div>
          <div className="foot-cols">
            <div>
              <b>Order</b>
              <a href={waLink("Hello! I'd like to know more about your cakes.")} target="_blank" rel="noopener">WhatsApp</a>
              <span className="muted selectable">{BRAND.phoneDisplay}</span>
            </div>
            <div><b>Follow</b><a href={BRAND.instagram} target="_blank" rel="noopener">Instagram</a><span className="muted">{BRAND.instagramHandle}</span></div>
            <div>
              <b>Pickup</b>
              <address className="addr">{BRAND.address.map((l) => <span key={l}>{l}</span>)}</address>
              <a href={mapsLink()} target="_blank" rel="noopener">Open in Google Maps</a>
            </div>
            <div><b>Explore</b><a href="#brownies">Brownies</a><a href="#celebration">Cakes</a><a href="#order">Order</a></div>
          </div>
        </div>
        <p className="fine">© {new Date().getFullYear()} {BRAND.name}. Prices and availability confirmed at the time of order.</p>
      </div>
    </footer>
  );
}
