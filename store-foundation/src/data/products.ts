// =============================================================================
// PRODUCT CATALOG — Edit this file to add, remove, or update products
// =============================================================================
// All prices are in CENTS (e.g., 1499 = $14.99). This avoids floating-point
// issues and matches how Stripe handles prices.
// =============================================================================

export interface Product {
  slug: string;
  name: string;
  price: number;
  description: string;
  shortDescription: string;
  category: string;
  image: string;
  images: string[];
  weight: string;
  inStock: boolean;
  featured: boolean;
}

const products: Product[] = [
  // ---------------------------------------------------------------------------
  // Raw Honey
  // ---------------------------------------------------------------------------
  {
    slug: "wildflower-raw-honey",
    name: "Wildflower Raw Honey",
    price: 1499,
    shortDescription:
      "Our signature multi-floral honey with complex flavors from Shenandoah Valley wildflowers.",
    description:
      "This is the honey that started it all. Our Wildflower Raw Honey is harvested from hives set along the edge of wildflower meadows in the Eastern Panhandle. The flavor is complex and changes subtly with each season — sometimes floral and light, sometimes rich and amber. It's never heated above hive temperature, so all the natural enzymes, pollen, and antioxidants are preserved. Perfect on toast, in tea, drizzled over yogurt, or eaten straight from the spoon. This is real honey, the way nature intended.",
    category: "Raw Honey",
    image: "/images/products/wildflower-raw-honey.svg",
    images: ["/images/products/wildflower-raw-honey.svg"],
    weight: "16 oz",
    inStock: true,
    featured: true,
  },
  {
    slug: "clover-raw-honey",
    name: "Clover Raw Honey",
    price: 1299,
    shortDescription:
      "Light, mild, and buttery — a classic everyday honey from our clover-field apiaries.",
    description:
      "Our Clover Raw Honey comes from hives placed in clover fields just outside Martinsburg. It's light in color with a mild, buttery sweetness that makes it incredibly versatile. This is the honey most people picture when they think of honey — but ours is raw and unprocessed, so the flavor is richer and more nuanced than anything you'll find at the grocery store. Great for baking, sweetening coffee, or anywhere you want a clean honey flavor without overpowering other ingredients.",
    category: "Raw Honey",
    image: "/images/products/clover-raw-honey.svg",
    images: ["/images/products/clover-raw-honey.svg"],
    weight: "16 oz",
    inStock: true,
    featured: false,
  },
  {
    slug: "buckwheat-raw-honey",
    name: "Buckwheat Raw Honey",
    price: 1699,
    shortDescription:
      "Dark, bold, and molasses-like — our richest honey, packed with antioxidants.",
    description:
      "Buckwheat honey is the boldest honey we produce. It's dark, almost like molasses, with a rich, malty flavor and a slightly tangy finish. It's an acquired taste for some, but once you try it, you'll be hooked. Buckwheat honey has been shown to contain more antioxidants than lighter varieties, and it's a traditional remedy for sore throats and coughs. Use it in marinades, drizzle it over strong cheeses, or stir it into oatmeal. This one sells out fast every season, so grab it while you can.",
    category: "Raw Honey",
    image: "/images/products/buckwheat-raw-honey.svg",
    images: ["/images/products/buckwheat-raw-honey.svg"],
    weight: "16 oz",
    inStock: true,
    featured: true,
  },

  // ---------------------------------------------------------------------------
  // Infused Honey
  // ---------------------------------------------------------------------------
  {
    slug: "hot-pepper-infused-honey",
    name: "Hot Pepper Infused Honey",
    price: 1399,
    shortDescription:
      "Sweet heat — raw honey infused with locally grown cayenne and habanero peppers.",
    description:
      "Our Hot Pepper Infused Honey is the perfect balance of sweet and spicy. We infuse our raw wildflower honey with a blend of cayenne and habanero peppers grown right here in the Eastern Panhandle. The heat builds slowly — you taste the honey first, then the warmth kicks in. It's incredible on fried chicken, drizzled on pizza, stirred into cocktails, or used as a glaze for grilled salmon. This is our best-selling infused honey, and once you try it, you'll understand why.",
    category: "Infused Honey",
    image: "/images/products/hot-pepper-honey.svg",
    images: ["/images/products/hot-pepper-honey.svg"],
    weight: "12 oz",
    inStock: true,
    featured: true,
  },
  {
    slug: "lavender-infused-honey",
    name: "Lavender Infused Honey",
    price: 1399,
    shortDescription:
      "Delicate and floral — raw honey infused with dried lavender from our garden.",
    description:
      "We grow lavender right next to our hives, and this honey captures that pairing perfectly. Our Lavender Infused Honey starts with our clover raw honey base, then we slowly infuse it with dried lavender buds over several weeks. The result is a delicate, floral honey that's beautiful in tea, on scones, drizzled over vanilla ice cream, or stirred into a warm glass of milk before bed. It also makes a wonderful gift — the flavor is elegant and unexpected.",
    category: "Infused Honey",
    image: "/images/products/lavender-honey.svg",
    images: ["/images/products/lavender-honey.svg"],
    weight: "12 oz",
    inStock: true,
    featured: false,
  },
  {
    slug: "cinnamon-infused-honey",
    name: "Cinnamon Infused Honey",
    price: 1299,
    shortDescription:
      "Warm and cozy — raw honey blended with Ceylon cinnamon for a natural sweetener.",
    description:
      "Our Cinnamon Infused Honey is a warm, comforting blend of raw wildflower honey and Ceylon cinnamon. The cinnamon is folded in slowly to create a smooth, spreadable consistency — no gritty texture, just pure cinnamon-honey goodness. Spread it on warm bread, swirl it into oatmeal, add it to your morning coffee, or mix it into a warm toddy on a cold evening. It's one of our most popular holiday sellers and makes a perfect stocking stuffer.",
    category: "Infused Honey",
    image: "/images/products/cinnamon-honey.svg",
    images: ["/images/products/cinnamon-honey.svg"],
    weight: "12 oz",
    inStock: true,
    featured: false,
  },

  // ---------------------------------------------------------------------------
  // Bee Products
  // ---------------------------------------------------------------------------
  {
    slug: "beeswax-candle-set",
    name: "Beeswax Candle Set",
    price: 2499,
    shortDescription:
      "Hand-poured beeswax candles — set of 3 pillars with a natural honey scent.",
    description:
      "Our beeswax candles are hand-poured from 100% pure beeswax — a byproduct of our honey harvesting. Each set includes three pillar candles in graduated sizes. Beeswax candles burn cleaner and longer than paraffin, and they produce a warm, subtle honey scent as they burn. They also release negative ions that can help purify the air. These make a beautiful gift or a lovely addition to your own home. Each candle features a natural cotton wick and a slight golden color from the beeswax.",
    category: "Bee Products",
    image: "/images/products/beeswax-candles.svg",
    images: ["/images/products/beeswax-candles.svg"],
    weight: "3-pack",
    inStock: true,
    featured: true,
  },
  {
    slug: "honey-lip-balm-set",
    name: "Honey Lip Balm Set",
    price: 999,
    shortDescription:
      "All-natural lip balm made with our beeswax and honey — set of 4 flavors.",
    description:
      "Keep your lips moisturized with our all-natural lip balm made from our own beeswax and honey. Each set includes four tubes in different flavors: Original Honey, Lavender Honey, Mint Honey, and Cinnamon Honey. The base is simple and clean — beeswax, coconut oil, honey, and vitamin E — with no artificial fragrances, colors, or preservatives. These make great gifts, stocking stuffers, or an everyday essential. Made in small batches in our workshop.",
    category: "Bee Products",
    image: "/images/products/lip-balm-set.svg",
    images: ["/images/products/lip-balm-set.svg"],
    weight: "4-pack",
    inStock: true,
    featured: false,
  },
  {
    slug: "raw-honeycomb",
    name: "Raw Honeycomb",
    price: 1899,
    shortDescription:
      "A piece of the hive — fresh-cut honeycomb with raw honey still inside.",
    description:
      "This is honey in its most natural form — a fresh-cut piece of honeycomb, straight from the hive. The wax comb is entirely edible and has a pleasant, chewy texture. Cut a piece and spread it on warm toast, place it on a cheese board, or just bite into it for a pure honey experience. Our honeycomb is harvested from the same hives as our raw honey, so you're getting all the same enzymes, pollen, and flavor — plus the added benefit of beeswax. Each piece is approximately 12 oz and comes in a clear container.",
    category: "Bee Products",
    image: "/images/products/honeycomb.svg",
    images: ["/images/products/honeycomb.svg"],
    weight: "12 oz",
    inStock: true,
    featured: false,
  },
  {
    slug: "bee-pollen-granules",
    name: "Bee Pollen Granules",
    price: 1999,
    shortDescription:
      "Nutrient-rich bee pollen granules — a natural superfood from our hives.",
    description:
      "Bee pollen is one of nature's most complete foods, containing proteins, vitamins, minerals, and antioxidants. Our pollen granules are collected from traps at the hive entrance and dried at low temperatures to preserve their nutritional value. Add a teaspoon to your smoothie, sprinkle over yogurt or acai bowls, or just eat them by the spoonful. The flavor is mildly sweet and floral with a slight crunch. Start with a small amount to make sure you don't have a sensitivity, then build up from there. Stored in the freezer, pollen stays fresh for up to a year.",
    category: "Bee Products",
    image: "/images/products/bee-pollen.svg",
    images: ["/images/products/bee-pollen.svg"],
    weight: "8 oz",
    inStock: true,
    featured: false,
  },
];

// =============================================================================
// Helper Functions — Used by pages and components
// =============================================================================

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured && p.inStock);
}

export function getCategories(): string[] {
  const cats = new Set(products.map((p) => p.category));
  return Array.from(cats);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export default products;
