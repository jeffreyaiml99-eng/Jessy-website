/* ------------------------------------------------------------------
   EDIT HERE: business details. Replace the placeholders.
   ------------------------------------------------------------------ */
export const BRAND = {
  name: "Healthy Brownies",
  baker: "Jessy",
  whatsapp: "919884881016", // country code + number, digits only
  phoneDisplay: "+91 98848 81016",
  instagram: "https://www.instagram.com/jjj_homebakers/",
  instagramHandle: "@jjj_homebakers",
  noticeDays: 3,
  address: ["Sorento Castle", "31/16/1-8, Club Road, MKB Nagar", "M.S. Nagar, Mukta Gardens, Chetpet", "Chennai, Tamil Nadu 600031"],
  area: "Chetpet, Chennai"
};

export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([BRAND.name, ...BRAND.address].join(", "))}`;

export const waLink = (text) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

/* Menu. To add a real photo: put the file in public/images and set img: "images/butter-cake.jpg".
   Until then each bake shows its own cross-section colours (strata: [colour, thickness]). */
// Menu sections, in page order. Brownies lead.
export const CATS = [
  { id: "brownies", label: "Brownies", title: "Brownies & blondies",
    blurb: "Fudgy, crackle-topped and cut fresh from the tray. Order a box, or a whole tray dressed for the occasion." },
  { id: "celebration", label: "Celebration Cakes", title: "Celebration cakes",
    blurb: "Birthdays, anniversaries and weddings. Every cake is finished by hand, around your theme and your message." },
  { id: "festive", label: "Plum & Rum Cakes", title: "Plum & rum cakes",
    blurb: "Christmas fruit cakes, dense with soaked fruit and nuts. With rum and brandy, or without." },
  { id: "teatime", label: "Tea-time Cakes", title: "Tea-time cakes",
    blurb: "Simple, buttery cakes for the evening cup of tea or filter coffee." },
  { id: "cookies", label: "Cookies", title: "Cookies & treats",
    blurb: "Butter cookies, chocolate swirls and keepsake tins. Easy to gift, hard to share." }
];

// "₹1,400 / half tray" -> 1400
export const priceValue = (price) => Number((price || "").split("/")[0].replace(/[^0-9]/g, "")) || 0;
export const rupees = (n) => "₹" + n.toLocaleString("en-IN");

// Price for a chosen size. The first size is the starting price; bigger sizes step up from it.
// Set exact prices per item with `prices: { "1 kg": 1200 }` to override the steps.
const STEP = [1, 1.9, 2.8, 3.7, 4.6];
const round50 = (n) => Math.round(n / 50) * 50;
export const sizePrice = (item, size) => {
  if (item.prices && item.prices[size]) return item.prices[size];
  const base = priceValue(item.price);
  const i = Math.max(0, item.sizes.indexOf(size));
  return i === 0 ? base : round50(base * (STEP[i] ?? STEP[STEP.length - 1]));
};

const CAKE = ["½ kg", "1 kg", "1.5 kg", "2 kg"];

export const ITEMS = [
  { name: "Choco Truffle Cake", price: "₹650 / ½ kg", cat: "celebration", badge: "Bestseller", sizes: CAKE, img: "images/choco-truffle-cake.jpg",
    desc: "Moist chocolate sponge under a glossy truffle ganache, finished with a chocolate lattice, gold pearls and chocolate bars.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Black Forest Cake", price: "₹550 / ½ kg", cat: "celebration", sizes: CAKE, img: "images/black-forest-cake.jpg",
    desc: "Chocolate sponge layered with fresh cream and cherries, covered in chocolate shavings. Personalised with a message on top.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "White Forest Cake", price: "₹600 / ½ kg", cat: "celebration", sizes: CAKE, img: "images/white-forest-cake.jpg",
    desc: "Vanilla sponge and whipped cream, topped with white chocolate shavings and glossy red cherries.",
    strata: [["#F7F1EA", 1], ["#EAD7B8", 2], ["#F7F1EA", 0.7], ["#EAD7B8", 2]] },
  { name: "Butterscotch Cake", price: "₹600 / ½ kg", cat: "celebration", sizes: CAKE, img: "images/butterscotch-cake.jpg",
    desc: "Butterscotch sponge with caramel cream and crunchy praline, finished with piped rosettes.",
    strata: [["#C98A3A", 1], ["#F0D29A", 2], ["#C98A3A", 0.6], ["#F0D29A", 2]] },
  { name: "Rose Milk Cake", price: "₹700 / ½ kg", cat: "celebration", badge: "Chennai favourite", sizes: ["½ kg", "1 kg"], img: "images/rose-milk-cake.jpg",
    desc: "Soft pink sponge soaked in chilled rose milk, under whipped cream, dried rose petals and pistachios.",
    strata: [["#FBEFF2", 1], ["#F2A7B8", 3]] },
  { name: "Floral Buttercream Cake", price: "₹800 / ½ kg", cat: "celebration", sizes: CAKE, img: "images/floral-buttercream-cake.jpg",
    desc: "Watercolour buttercream in blue, violet and rose, crowned with piped rosettes, flowers and a gold topper.",
    strata: [["#6FA8DC", 1], ["#F2C6CF", 2], ["#C8B6E2", 1], ["#F2C6CF", 2]] },
  { name: "Theme Cakes", price: "₹1,800 / kg", cat: "celebration", badge: "For parties", sizes: ["1 kg", "2 kg", "3 kg+"], img: "images/theme-cake-jungle.jpg",
    desc: "Party cakes built around a theme, like our jungle cake with animal toppers and buttercream grass. Tell us what the birthday child loves.",
    strata: [["#F2B8C6", 1], ["#FBE7A1", 1], ["#A9D6E5", 1]] },
  { name: "Tier Cakes", price: "₹6,500 / 2 tiers", cat: "celebration", badge: "By design", sizes: ["2 tiers", "3 tiers", "4+ tiers"], img: "images/tier-cake.jpg",
    desc: "Multi-tier cakes for weddings, anniversaries and milestones, finished with fresh-look roses, monograms and gold detail.",
    strata: [["#F3E6DA", 1.2], ["#C9A15A", 0.25], ["#EADBC9", 2]] },
  { name: "Whipped Cream Birthday Cake", price: "₹550 / ½ kg", cat: "celebration", sizes: CAKE, img: "images/ribbon-birthday-cake.jpg",
    desc: "A fresh-cream cake piped with rosettes and tied with satin ribbons, with your message written on top.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Dream Cake", img: "images/dream-cake.jpg", sample: true, price: "₹650 / small tin", cat: "celebration", badge: "Trending", sizes: ["Small tin", "Large tin"],
    desc: "Layers of chocolate sponge, velvety custard cream and a glossy chocolate top, served in its tin.",
    strata: [["#2E1810", 1], ["#E9D3A6", 1.4], ["#6B3E26", 1.6], ["#E9D3A6", 1.4]] },
  { name: "White Chocolate Cake", img: "images/white-chocolate-cake.jpg", sample: true, price: "₹650 / ½ kg", cat: "celebration", sizes: CAKE,
    desc: "Soft vanilla sponge with white chocolate cream, light and elegant for any occasion.",
    strata: [["#F6EBDD", 1], ["#EAD7B8", 2], ["#FBF4EA", 0.7], ["#EAD7B8", 2]] },
  { name: "Cupcakes", price: "₹360 / box of 6", cat: "celebration", sizes: ["Box of 6", "Box of 12"], img: "images/cupcakes.jpg",
    desc: "Golden, soft cupcakes baked in paper cups. Plain for tea, or frosted to match your party colours.",
    strata: [["#F2C6CF", 1.4], ["#C98A4B", 3]] },
  { name: "Butter Cake", price: "₹350 / ½ kg", cat: "teatime", sizes: ["½ kg", "1 kg"], img: "images/butter-cake.jpg",
    desc: "Golden, fine-crumbed and fragrant with real butter. The cake everyone remembers from childhood.",
    strata: [["#B9772E", 0.5], ["#F0CB7A", 4]] },
  { name: "Walnut Tea Cake", price: "₹450 / ½ kg", cat: "teatime", sizes: ["½ kg", "1 kg"], img: "images/walnut-tea-cake.jpg",
    desc: "A soft, golden tea cake studded with walnuts. Simple, nutty and perfect with filter coffee.",
    strata: [["#A86A2C", 0.5], ["#D9A85A", 4]] },
  { name: "Choco Chip Cake", price: "₹500 / tin", cat: "teatime", sizes: ["Round tin"], img: "images/choco-chip-cake.jpg",
    desc: "A tall vanilla cake baked in its tin, with chocolate chips through every slice.",
    strata: [["#A86A2C", 0.5], ["#E8BF7A", 4]] },
  { name: "Tea Cake Slices", price: "₹400 / box", cat: "teatime", sizes: ["Box", "Loaf"], img: "images/tea-cake-assortment.jpg",
    desc: "Sliced tea cakes in assorted flavours and colours, including marble and butter. Ideal for gatherings.",
    strata: [["#A86A2C", 0.5], ["#E8BF7A", 4]] },
  { name: "Sri Lankan Love Cake", img: "images/sri-lankan-love-cake.jpg", sample: true, price: "₹550 / ½ kg", cat: "teatime", badge: "Heritage", sizes: ["½ kg", "1 kg"],
    desc: "Semolina and cashew cake with pumpkin preserve, rose water, cardamom and nutmeg. Chewy, rich and aromatic.",
    strata: [["#8C5A22", 0.5], ["#D9A85A", 2], ["#C9944A", 2]] },
  { name: "Marble Cake", price: "₹380 / ½ kg", cat: "teatime", sizes: ["½ kg", "1 kg"], img: "images/marble-cake.jpg",
    desc: "Vanilla and chocolate batters swirled together into a soft, tender loaf.",
    strata: [["#A0692F", 0.5], ["#F0D29A", 1], ["#5C3420", 0.8], ["#F0D29A", 1.2]] },
  { name: "Alcoholic Plum Cake", price: "₹650 / ½ kg", cat: "festive", badge: "Christmas", sizes: ["½ kg", "1 kg"], img: "images/alcoholic-plum-cake.jpg",
    desc: "Spiced Christmas cake packed with dark raisins, cherries and nuts steeped in rum and brandy.",
    strata: [["#2C140E", 0.5], ["#5B2A1A", 4]] },
  { name: "Non-Alcoholic Plum Cake", price: "₹500 / ½ kg", cat: "festive", sizes: ["½ kg", "1 kg"], img: "images/non-alcoholic-plum-cake.jpg",
    desc: "Jewelled with colourful tutti-frutti, raisins and cashews. All the festive warmth, with fruit soaked in juices instead of spirits.",
    strata: [["#3A1C12", 0.5], ["#70361F", 4]] },
  { name: "Classic Fudge Brownie", price: "₹450 / box of 6", cat: "brownies", badge: "Signature", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/classic-fudge-brownie.jpg",
    desc: "Dense and fudgy with a shiny, crackled top. Cut fresh from the tray, so every square has that dark, gooey centre.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Double Chocolate Brownie", price: "₹500 / box of 6", cat: "brownies", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/double-chocolate-brownie.jpg",
    desc: "Fudge brownie studded with chunks of chocolate that melt into glossy pockets.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Triple Chocolate Brownie", price: "₹550 / box of 6", cat: "brownies", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/triple-chocolate-brownie.jpg",
    desc: "Three chocolates in one tray, finished with a scatter of crunchy nuts on the crackly top.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Celebration Brownie Tray", price: "₹1,400 / half tray", cat: "brownies", badge: "Personalised", sizes: ["Half tray", "Full tray"], img: "images/brownie-tray-name.jpg",
    desc: "A whole brownie tray dressed like a cake, with chocolate piping, pearls and the name of your choice. Square or round.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Heart Brownie", price: "₹1,100 / medium", cat: "brownies", badge: "Anniversary", sizes: ["Medium", "Large"], img: "images/brownie-heart.jpg",
    desc: "A heart-shaped brownie in dark and white chocolate, scattered with sugar hearts. Made for anniversaries and proposals.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "White Chocolate Blondie", price: "₹500 / box of 6", cat: "brownies", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/blondie-squares.jpg",
    desc: "The golden cousin of the brownie. White chocolate, butter and vanilla in a chewy bar with a crackled top.",
    strata: [["#B98642", 0.4], ["#E2B86E", 4]] },
  { name: "Karuppu Kavuni Brownie", price: "₹550 / box of 6", cat: "brownies", badge: "Black rice", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/black-rice-brownie.jpg",
    desc: "Fudgy brownie made with karuppu kavuni black rice flour, topped with slivered almonds.",
    strata: [["#3E2418", 0.4], ["#2A1810", 4]] },
  { name: "Ragi Brownie", price: "₹500 / box of 6", cat: "brownies", badge: "Ragi", sizes: ["Box of 6", "Box of 12", "Full tray"], img: "images/ragi-brownie.jpg",
    desc: "Made with ragi in place of maida, with the same crackly top and a scatter of chopped nuts.",
    strata: [["#3E2418", 0.4], ["#2A1810", 4]] },
  { name: "Nutella Cookie Tin", price: "₹750 / small tin", cat: "cookies", badge: "Gift", sizes: ["Small tin", "Large tin"], img: "images/cookie-tin.jpg",
    desc: "Soft-centred cookies with a molten Nutella heart, packed in a keepsake tin tied with ribbon.",
    strata: [["#8A5A30", 1], ["#A8743F", 2]] },
  { name: "Butter Cookies", price: "₹250 / box of 12", cat: "cookies", sizes: ["Box of 12", "Box of 24"], img: "images/butter-cookies.jpg",
    desc: "Melt-in-the-mouth butter cookies, fork-pressed by hand.",
    strata: [["#C89350", 1], ["#E2B86E", 2]] },
  { name: "Kambu Cookies", price: "₹300 / box of 12", cat: "cookies", img: "images/kambu-cookies.jpg", sample: true, sizes: ["Box of 12", "Box of 24"],
    desc: "Crisp kambu cookies with jaggery and butter. Nutty and wholesome.",
    strata: [["#A88B55", 1], ["#C8B07A", 3]] },
  { name: "Ragi Cookies", price: "₹300 / box of 12", cat: "cookies", img: "images/ragi-cookies.jpg", sample: true, sizes: ["Box of 12", "Box of 24"],
    desc: "Ragi cookies with an earthy, cocoa-like depth.",
    strata: [["#6E4535", 1], ["#8A5A44", 3]] },
  { name: "Karuppu Kavuni Cookies", price: "₹350 / box of 12", cat: "cookies", img: "images/karuppu-kavuni-cookies.jpg", sample: true, sizes: ["Box of 12", "Box of 24"],
    desc: "Made with heritage black rice flour. Deep violet, crisp and fragrant.",
    strata: [["#1E141C", 1], ["#3A2636", 3]] },
  { name: "Chocolate Swirl Cookies", price: "₹300 / box of 12", cat: "cookies", sizes: ["Box of 12", "Box of 24"], img: "images/chocolate-swirl-cookies.jpg",
    desc: "Piped chocolate butter cookies with a rosette swirl. Crisp edges, tender centre.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] },
  { name: "Choco Chip Cookie Bites", price: "₹300 / jar", cat: "cookies", sizes: ["Jar", "Box of 24"], img: "images/choco-chip-cookie-bites.jpg",
    desc: "Bite-sized cookies dotted with chocolate chips. Dangerously easy to keep eating.",
    strata: [["#C89350", 1], ["#6B4226", 0.5], ["#E2B86E", 2]] },
  { name: "Homemade Chocolate Bars", price: "₹300 / pack of 3", cat: "cookies", badge: "New", sizes: ["Pack of 3", "Pack of 6"], img: "images/homemade-chocolate-bars.jpg",
    desc: "Hand-moulded chocolate bars with colourful fruit fillings. A lovely return gift.",
    strata: [["#4A2A1A", 0.4], ["#2E1A10", 4]] }
];

export const OCCASIONS = ["Weddings", "Birthdays", "Kids’ theme parties", "Baby showers", "Anniversaries", "Engagements", "Corporate"];

export const STEPS = [
  { title: "Tell us the occasion", text: "Date, guest count, theme, colours, and any reference pictures you love." },
  { title: "We design it with you", text: "We suggest flavours, tier sizes and decoration, and confirm the quote." },
  { title: "Confirm with an advance", text: "Your date is reserved once the advance is received." },
  { title: "Baked fresh for your day", text: "Finished the day before or the morning of, ready for pickup or delivery." }
];

export const FAQS = [
  ["How early should I order?", "We take orders on a pre-booking basis, at least three days ahead. For tier cakes and detailed theme cakes, one to two weeks helps us plan the design. Christmas plum cakes are baked in limited batches, so book early."],
  ["Do you make eggless cakes?", "Many of our cakes can be made eggless. Mention it in your order and we will confirm which flavours are available."],
  ["Do you deliver?", "Pickup is from our kitchen at Sorento Castle, Club Road, Chetpet, Chennai 600031. Delivery can be arranged across Chennai, with charges based on distance."],
  ["How do I pay?", "An advance confirms your order, with the balance on pickup or delivery. UPI and bank transfer are accepted."],
  ["How should I store my cake?", "Cream and ganache cakes go in the fridge and are best within two days. Butter, tea, marble and plum cakes keep well at room temperature in an airtight box for several days."]
];

/* Customer reviews: real people who have tasted the bakes. Add more as { name, bake, quote }. */
export const TESTIMONIALS = [
  { name: "Jeffrey", bake: "Classic Fudge Brownie",
    quote: "Rich, dense and properly chocolatey, with nuts in every bite. You can tell nothing is held back on the ingredients." },
  { name: "Xavier", bake: "Celebration Brownie Tray",
    quote: "Looked beautiful and tasted even better. Fudgy all the way through, and gone within minutes." },
  { name: "Angela", bake: "Choco Truffle Cake",
    quote: "The ganache was silky and not too sweet, and the sponge was so moist. Everyone asked where the cake was from." }
];

export const OCCASION_OPTIONS = ["Just because", "Birthday", "Wedding", "Anniversary", "Baby shower", "Festival", "Corporate / gifting"];
