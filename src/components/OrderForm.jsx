import { useState } from "react";
import { BRAND, ITEMS, OCCASION_OPTIONS, rupees, sizePrice, waLink } from "../data/site.js";

const minDate = new Date(Date.now() + BRAND.noticeDays * 864e5).toISOString().slice(0, 10);

const EMPTY = { date: "", occasion: OCCASION_OPTIONS[0], get: "Pickup", name: "", area: "", notes: "" };

const itemOf = (name) => ITEMS.find((i) => i.name === name);
const linePrice = (l) => sizePrice(itemOf(l.name), l.size) * l.qty;
// Cookies don't carry a written message or a decoration theme.
const decorated = (l) => itemOf(l.name).cat !== "cookies";

function buildNote(cart, f) {
  const date = f.date
    ? new Date(f.date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
    : "To be decided";
  const est = cart.reduce((n, l) => n + linePrice(l), 0);
  const lines = [`Hello! I'd like to order from ${BRAND.name}.`, ""];
  cart.forEach((l, i) => {
    const p = linePrice(l);
    lines.push(`${i + 1}. ${l.name} · ${l.size} × ${l.qty}${p ? ` · ${rupees(p)}` : ""}`);
    const extra = [l.egg || "With egg"];
    if (decorated(l) && l.msg?.trim()) extra.push(`Message: "${l.msg.trim()}"`);
    if (decorated(l) && l.theme?.trim()) extra.push(`Theme/colours: ${l.theme.trim()}`);
    lines.push(`   ${extra.join(" · ")}`);
  });
  if (est) lines.push("", `Estimated total: ${rupees(est)}`);
  lines.push(
    "",
    `Needed on: ${date}`,
    `Occasion: ${f.occasion}`,
    `${f.get}${f.area.trim() ? " · " + f.area.trim() : ""}`
  );
  if (f.notes.trim()) lines.push(`Notes: ${f.notes.trim()}`);
  if (f.name.trim()) lines.push("", `Name: ${f.name.trim()}`);
  return { text: lines.join("\n"), est };
}

export default function OrderForm({ cart, onAdd, onUpdate, onRemove, onClear }) {
  const [f, setF] = useState(EMPTY);
  const { text, est } = buildNote(cart, f);
  const pieces = cart.reduce((n, l) => n + l.qty, 0);

  const bind = (key) => ({
    id: `f-${key}`,
    value: f[key],
    onChange: (e) => setF({ ...f, [key]: e.target.value })
  });

  return (
    <section id="order" className="order">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Your order</p>
          <h2>Book several bakes in one message</h2>
          <p className="lede">
            Add brownies, cakes and cookies from the menu. Set the size, quantity, egg preference, message and theme for each
            one, then send the whole order to us on WhatsApp at once. Please book at least {BRAND.noticeDays} days ahead.
          </p>
        </div>
        <div className="order-grid">
          <div className="order-main">
            <div className="basket">
              <div className="basket-head">
                <h3>Bakes <span className="muted">({pieces})</span></h3>
                {cart.length > 0 && <button type="button" className="link" onClick={onClear}>Clear all</button>}
              </div>
              {cart.length === 0 && (
                <p className="basket-empty">Nothing added yet. Tap <b>Add to order</b> on any bake above, or choose one below.</p>
              )}
              <ul className="lines">
                {cart.map((l, n) => {
                  const item = itemOf(l.name);
                  const id = `l${n}`;
                  return (
                    <li key={l.id} className="line">
                      <div className="line-top">
                        <div className="line-name">
                          <b>{l.name}</b>
                          <span>{rupees(sizePrice(item, l.size))} each</span>
                        </div>
                        <select id={`${id}-size`} aria-label={`Size for ${l.name}`} value={l.size} onChange={(e) => onUpdate(l.id, { size: e.target.value })}>
                          {item.sizes.map((s) => <option key={s} value={s}>{s} · {rupees(sizePrice(item, s))}</option>)}
                        </select>
                        <div className="stepper" role="group" aria-label={`Quantity for ${l.name}`}>
                          <button type="button" aria-label="One less" onClick={() => (l.qty > 1 ? onUpdate(l.id, { qty: l.qty - 1 }) : onRemove(l.id))}>−</button>
                          <span>{l.qty}</span>
                          <button type="button" aria-label="One more" onClick={() => onUpdate(l.id, { qty: l.qty + 1 })}>+</button>
                        </div>
                        <b className="line-total">{rupees(linePrice(l))}</b>
                        <button type="button" className="remove" aria-label={`Remove ${l.name}`} onClick={() => onRemove(l.id)}>×</button>
                      </div>
                      <div className={`line-opts${decorated(l) ? "" : " short"}`}>
                        <div className="field">
                          <label htmlFor={`${id}-egg`}>Egg</label>
                          <select id={`${id}-egg`} value={l.egg || "With egg"} onChange={(e) => onUpdate(l.id, { egg: e.target.value })}>
                            <option>With egg</option><option>Eggless</option>
                          </select>
                        </div>
                        {decorated(l) && (
                          <>
                            <div className="field">
                              <label htmlFor={`${id}-msg`}>Message on this bake</label>
                              <input id={`${id}-msg`} type="text" placeholder="Happy 30th, Priya" value={l.msg || ""} onChange={(e) => onUpdate(l.id, { msg: e.target.value })} />
                            </div>
                            <div className="field">
                              <label htmlFor={`${id}-theme`}>Theme or colours</label>
                              <input id={`${id}-theme`} type="text" placeholder="Pastel pink and gold" value={l.theme || ""} onChange={(e) => onUpdate(l.id, { theme: e.target.value })} />
                            </div>
                          </>
                        )}
                      </div>
                      <button type="button" className="link again" onClick={() => onAdd(l.name, l.size, true)}>
                        + Another {l.name} with different options
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="field">
                <label htmlFor="f-add">Add another bake</label>
                <select id="f-add" value="" onChange={(e) => e.target.value && onAdd(e.target.value, undefined, true)}>
                  <option value="">Choose a bake…</option>
                  {ITEMS.map((i) => <option key={i.name} value={i.name}>{i.name}</option>)}
                </select>
              </div>
            </div>

            <form noValidate onSubmit={(e) => e.preventDefault()}>
              <div className="field">
                <label htmlFor="f-date">Needed on</label>
                <input type="date" min={minDate} {...bind("date")} />
              </div>
              <div className="field">
                <label htmlFor="f-occasion">Occasion</label>
                <select {...bind("occasion")}>{OCCASION_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
              </div>
              <div className="field">
                <label htmlFor="f-get">Pickup (Chetpet) or delivery</label>
                <select {...bind("get")}><option>Pickup</option><option>Delivery</option></select>
              </div>
              <div className="field">
                <label htmlFor="f-area">Area / locality</label>
                <input type="text" placeholder="For delivery" {...bind("area")} />
              </div>
              <div className="field full">
                <label htmlFor="f-name">Your name</label>
                <input type="text" placeholder="Your name" autoComplete="name" {...bind("name")} />
              </div>
              <div className="field full">
                <label htmlFor="f-notes">Anything else for the whole order</label>
                <textarea placeholder="Guest count, delivery time, allergies" {...bind("notes")} />
              </div>
            </form>
          </div>

          <aside className="receipt" aria-live="polite">
            <h3>Your order note</h3>
            <pre>{cart.length ? text : "Your bakes will appear here."}</pre>
            {est > 0 && (
              <p className="estimate"><span>Estimated total</span><b>{rupees(est)}</b></p>
            )}
            {cart.length > 0 ? (
              <a className="btn btn-solid" href={waLink(text)} target="_blank" rel="noopener">
                Send {cart.length > 1 ? `all ${cart.length} bakes` : "order"} on WhatsApp
              </a>
            ) : (
              <span className="btn btn-solid is-disabled" aria-disabled="true">Add a bake to send</span>
            )}
            <small>Prices are estimates. Custom decoration, toppers and delivery may change the final price, which we confirm on WhatsApp. Or message us at <span className="selectable">{BRAND.phoneDisplay}</span></small>
          </aside>
        </div>
      </div>
    </section>
  );
}
