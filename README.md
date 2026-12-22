# Jessy's bakery website (React version)

Menu and ordering site for Jessy's home bakery in Chetpet, Chennai.
Built by Jeffrey with Claude, handed over to Joel to merge with the live site at
https://jessysoven.store (repo: https://github.com/Joel-Eliza/jessysoven).

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # static site in dist/, works from any folder (base: "./")
```

Plain static output: `dist/` can go straight onto GitHub Pages.

## What is in here

| Part | Where | Notes |
|---|---|---|
| All content | `src/data/site.js` | Brand, phone, address, menu items, prices, FAQs, testimonials. Edit this file, not the components. |
| Menu sections | `CATS` in `site.js` | Brownies first, then Celebration cakes, Plum & rum, Tea-time, Cookies. |
| Menu items | `ITEMS` in `site.js` | About 35 bakes, each with name, price, sizes, photo, description. |
| Prices | `sizePrice()` in `site.js` | First size is the starting price. Bigger sizes step up (×1.9, ×2.8, ...) rounded to ₹50. Set exact prices per item with `prices: { "1 kg": 1200 }`. Prices are estimates; Jessy has not confirmed them yet. |
| Order cart | `src/App.jsx`, `src/components/OrderForm.jsx` | Several bakes in one WhatsApp message. Per bake: size, quantity, egg or eggless, message on the cake, theme/colours. Shared: date (min 3 days ahead), occasion, pickup or delivery, area, name, notes. Saved in localStorage. |
| WhatsApp | `waLink()` in `site.js` | Sends the order to +91 98848 81016 via `wa.me`. |
| Photos | `public/images/` | Product photos with backgrounds cleaned and put on one blush backdrop. |
| Meet the baker | `src/components/About.jsx` | Uses `public/images/jessy.jpg`. |
| Reviews | `TESTIMONIALS` in `site.js` | Jeffrey, Xavier and Angela, who have tasted the bakes. Do not add made-up reviews. |
| Pickup address | `BRAND.address` in `site.js` | Shown in the footer with a Google Maps link and in the FAQ. |
| Styles | `src/styles.css` | Light and dark themes, Bodoni Moda + Karla. Phones (≤640px) get swipeable rows per section. |
| Old version | `legacy/static-index.html` | First static HTML draft, kept for reference only. |

## Decisions already made with the family

- Brownies are the signature and lead the page. Only Classic Fudge Brownie carries the "Signature" badge.
- The healthy angle is the concept: ragi and karuppu kavuni (black rice) brownies and cookies stay on the menu.
- Removed on request: millet products for sale, "recently baked", gifting section, ragi cake, karuppu kavuni cake, baked cheesecake.
- Orders need 3 days' notice.
- Brand name used here is "Healthy Brownies"; the live site uses "Jessy's Oven". **Still to decide** (see below).

## Known gaps

- 6 items use AI sample photos and show a "Sample image" tag:
  Dream Cake, White Chocolate Cake, Sri Lankan Love Cake, Kambu Cookies, Ragi Cookies, Karuppu Kavuni Cookies.
  Replace with Jessy's real photos, then remove `sample: true`.
- Jessy recently sent new photos on WhatsApp. They were not downloaded yet.
- Prices need Jessy's confirmation.
- No link-preview image (og:image) or favicon yet.

## Suggested merge with jessysoven.store

Comparison done on 15 Dec 2026.

| Take from jessysoven.store | Keep from this repo |
|---|---|
| Scroll-driven brownie film in the hero | Full catalog with photos, sizes and prices |
| Dark studio photo style (wood table, brown backdrop) | Multi-item cart sent as one WhatsApp message |
| "Healthy side" section (millet, no-sugar items, no preservatives) | Egg/eggless, message and theme per bake |
| Courier note (brownies and plum cakes to other cities) | Testimonials, FAQ, pickup address with map |
| og:image, favicon, logo, custom domain | Mobile swipe rows per section |

Items listed on jessysoven.store but missing here (add with "Price on WhatsApp" until priced):
walnut and cashew brownies, red velvet, strawberry, black currant, rainbow, pineapple, mango,
gulab jamun, Russian honey, pinata chocolate, Kerala plum cake, Christmas plum pudding,
banana walnut (eggless), cupcake flavours, cashew and custard cookies, Dubai kunafa chocolate,
coconut ice snowballs.

Open questions for the family:
1. Final name: "Jessy's Oven" or "Healthy Brownies" (or Jessy's Oven with "Healthy Brownies" as the tagline)?
2. Should all product photos be redone in the dark studio style so they match?
3. The studio photos and film on jessysoven.store look AI-enhanced. Jessy should confirm they match her real bakes.
4. Which address goes live: jessysoven.store?
