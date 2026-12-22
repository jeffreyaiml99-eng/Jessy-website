import { useEffect, useState } from "react";
import { ITEMS } from "./data/site.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Ribbon from "./components/Ribbon.jsx";
import Collection from "./components/Collection.jsx";
import Celebrations from "./components/Celebrations.jsx";
import OrderForm from "./components/OrderForm.jsx";
import About from "./components/About.jsx";
import Faq from "./components/Faq.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";

function savedCart() {
  try {
    const c = JSON.parse(localStorage.getItem("cart") || "[]");
    return Array.isArray(c) ? c.filter((l) => ITEMS.some((i) => i.name === l.name)) : [];
  } catch {
    return [];
  }
}

export default function App() {
  // The order basket: one line per bake + size, each with its own quantity.
  const [cart, setCart] = useState(savedCart);
  useEffect(() => {
    try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {}
  }, [cart]);

  // From a menu card: bump the matching line. With `fresh`, always start a new line
  // (same bake with different options, e.g. one with egg and one eggless).
  const add = (name, size, fresh = false) => {
    const item = ITEMS.find((i) => i.name === name);
    const sz = size ?? item.sizes[0];
    const line = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, size: sz, qty: 1, egg: "With egg", msg: "", theme: "" };
    setCart((c) => {
      const hit = !fresh && c.find((l) => l.name === name && l.size === sz);
      if (hit) return c.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l));
      return [...c, line];
    });
  };
  const update = (id, patch) => setCart((c) => c.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const remove = (id) => setCart((c) => c.filter((l) => l.id !== id));
  const clear = () => setCart([]);
  const countOf = (name) => cart.filter((l) => l.name === name).reduce((n, l) => n + l.qty, 0);
  const total = cart.reduce((n, l) => n + l.qty, 0);

  const shop = { onAdd: add, countOf };

  return (
    <>
      <Header count={total} />
      <main id="top">
        <Hero />
        <Ribbon />
        <Collection cat="brownies" {...shop} />
        <Collection cat="celebration" {...shop} />
        <Celebrations />
        <Collection cat="festive" {...shop} />
        <Collection cat="teatime" {...shop} />
        <Collection cat="cookies" {...shop} />
        <OrderForm cart={cart} onAdd={add} onUpdate={update} onRemove={remove} onClear={clear} />
        <About />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp count={total} />
    </>
  );
}
