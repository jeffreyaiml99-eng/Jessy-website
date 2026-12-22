import { BRAND, ITEMS } from "../data/site.js";
import CakeMedia from "./CakeMedia.jsx";

const HERO = { name: "Classic fudge brownies", img: "images/fudge-brownie-squares.jpg" };

export default function Hero() {
  const brownies = ITEMS.filter((i) => i.cat === "brownies").length;
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Certified home baker · {BRAND.area}</p>
          <h1>Brownies, made the <em className="foil">honest</em> way.</h1>
          <p className="lede">
            Dense, fudgy and crackle-topped, baked in small batches with real chocolate and butter and no preservatives.
            Our brownies are the signature. Alongside them: celebration cakes, plum and rum cakes, and cookies.
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#brownies">Shop brownies</a>
            <a className="btn btn-ghost" href="#order">Build an order</a>
          </div>
          <div className="hero-facts">
            <div><b>{brownies}</b><span>signature brownies</span></div>
            <div><b>{BRAND.noticeDays} days</b><span>advance booking</span></div>
            <div><b>0</b><span>preservatives</span></div>
          </div>
        </div>
        <div className="vitrine">
          <div className="arch"><div className="arch-inner"><CakeMedia item={HERO} /></div></div>
          <div className="vitrine-tag">
            <p className="eyebrow">The signature</p>
            <p>Classic fudge brownies, cut fresh from the tray</p>
          </div>
        </div>
      </div>
    </div>
  );
}
