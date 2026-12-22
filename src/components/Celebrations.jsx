import { OCCASIONS, STEPS } from "../data/site.js";

export default function Celebrations() {
  return (
    <section id="celebrations" className="celebrate">
      <div className="wrap celebrate-grid">
        <div>
          <p className="eyebrow">Celebration &amp; theme cakes</p>
          <h2 className="title-lg">Your occasion, built in sponge and ganache</h2>
          <p className="lede">
            Tiered wedding cakes, birthday theme cakes, baby showers and anniversaries. Tell us the story and the
            guest count. We design the flavours, the tiers and the finish around it.
          </p>
          <div className="occasions">
            {OCCASIONS.map((o) => <span key={o}>{o}</span>)}
          </div>
          <a className="btn" href="#celebration">Choose a celebration cake</a>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}><div><h3>{s.title}</h3><p>{s.text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
