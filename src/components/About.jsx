import { BRAND } from "../data/site.js";

export default function About() {
  return (
    <section id="about" className="about-band">
      <div className="wrap about">
        <figure className="portrait">
          <div className="portrait-frame">
            <img src="images/jessy.jpg" alt={`${BRAND.baker} with a three-tier anniversary cake she baked`} loading="lazy" />
          </div>
          <figcaption>{BRAND.baker}, with a 25th anniversary cake from her kitchen</figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow">Meet the baker</p>
          <h2>Hello, I’m <em className="foil">{BRAND.baker}</em>.</h2>
          <blockquote>Every cake leaves my kitchen the way I would want it on my own family’s table.</blockquote>
          <p>What began as birthday cakes for family and Christmas plum cakes for neighbours grew, one recommendation at a time, into {BRAND.name}.</p>
          <p>I bake in small batches and I don’t hold back on what goes in: good chocolate, real butter and a generous hand with the nuts. The brownies are my signature, and the celebration cakes are where I get to design something for your day.</p>
          <p>{BRAND.name} is a certified home bakery. There is no shop counter here. Each order is a conversation with me, and each bake is made only after you ask for it.</p>
          <p className="sign">{BRAND.baker}</p>
        </div>
      </div>
    </section>
  );
}
