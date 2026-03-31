// =============================================================================
// STORE CONFIGURATION — Edit this file to customize your online store
// =============================================================================
// This is the single source of truth for all your business information.
// Change the values below and your entire website updates automatically.
// =============================================================================

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
}

export interface SocialLink {
  platform: "facebook" | "instagram" | "twitter" | "linkedin" | "youtube" | "yelp" | "google";
  url: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
  product: string;
}

export interface ShippingInfo {
  domestic: string;
  processing: string;
  carriers: string[];
  freeShippingMinimum: number;
  flatRateAmount: number;
  details: string;
}

export interface ReturnPolicy {
  window: string;
  details: string;
}

export interface StoreConfig {
  // Identity
  name: string;
  tagline: string;
  description: string;
  logo: string;
  favicon: string;

  // Contact
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };

  // Hours
  hours: BusinessHours[];

  // Theme Colors — These drive the entire site color scheme.
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    dark: string;
    light: string;
  };

  // Social Media
  social: SocialLink[];

  // About
  story: string;
  mission: string;
  values: { title: string; description: string }[];

  // Team
  team: TeamMember[];

  // Testimonials
  testimonials: Testimonial[];

  // Shipping & Returns
  shipping: ShippingInfo;
  returns: ReturnPolicy;

  // SEO
  seo: {
    titleTemplate: string;
    defaultDescription: string;
    siteUrl: string;
    ogImage: string;
  };

  // Google Maps (optional — leave empty to show address text instead)
  googleMapsEmbedUrl: string;

  // Contact Form
  contactReasons: string[];
  contactForm: {
    recipientEmail: string;
    subjectPrefix: string;
  };

  // Footer
  footer: {
    copyrightHolder: string;
    showPoweredBy: boolean;
  };
}

// =============================================================================
// YOUR STORE DATA — Edit everything below this line
// =============================================================================

const storeConfig: StoreConfig = {
  // -------------------------------------------------------------------------
  // Store Identity
  // -------------------------------------------------------------------------
  name: "Martinsburg Honey Co.",
  tagline: "Pure Appalachian Honey, Straight from Our Hives to Your Table",
  description:
    "Martinsburg Honey Co. is a family-run apiary in the heart of West Virginia's Eastern Panhandle. We produce small-batch raw honey, infused honey, and natural bee products using sustainable beekeeping practices. Every jar is harvested by hand from our hives in the Shenandoah Valley.",
  logo: "/images/logo.svg",
  favicon: "/favicon.ico",

  // -------------------------------------------------------------------------
  // Contact Information
  // -------------------------------------------------------------------------
  phone: "(304) 555-0142",
  email: "hello@martinsburghoney.com",
  address: {
    street: "118 S Queen St",
    city: "Martinsburg",
    state: "WV",
    zip: "25401",
  },
  geo: {
    latitude: 39.4562,
    longitude: -77.9639,
  },

  // -------------------------------------------------------------------------
  // Business Hours
  // -------------------------------------------------------------------------
  hours: [
    { day: "Monday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Tuesday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Wednesday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Thursday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Friday", open: "9:00 AM", close: "5:00 PM" },
    { day: "Saturday", open: "10:00 AM", close: "3:00 PM" },
    { day: "Sunday", open: "", close: "", closed: true },
  ],

  // -------------------------------------------------------------------------
  // Theme Colors
  // -------------------------------------------------------------------------
  colors: {
    primary: "#b45309",    // Warm amber — buttons, links, headings
    secondary: "#166534",  // Forest green — secondary elements
    accent: "#dc2626",     // Action red — CTAs, sale badges
    dark: "#292524",       // Stone dark — header, footer backgrounds
    light: "#fefce8",      // Warm yellow tint — section backgrounds
  },

  // -------------------------------------------------------------------------
  // Social Media Links
  // -------------------------------------------------------------------------
  social: [
    { platform: "facebook", url: "https://facebook.com/martinsburghoney" },
    { platform: "instagram", url: "https://instagram.com/martinsburghoney" },
    { platform: "yelp", url: "https://yelp.com/biz/martinsburg-honey-co" },
  ],

  // -------------------------------------------------------------------------
  // About — Story, Mission & Values
  // -------------------------------------------------------------------------
  story:
    "Martinsburg Honey Co. started in 2018 when Helen and Jim Carter set up two backyard hives on their property outside Martinsburg, WV. What began as a hobby quickly grew into a passion. Within a year, neighbors were knocking on the door asking to buy jars. By 2020, we had expanded to 40 hives across three locations in the Eastern Panhandle — tucked into wildflower meadows, clover fields, and along the edge of the Appalachian forest. Today, we produce over 2,000 pounds of raw honey each season, along with infused honeys, beeswax candles, and other hive products. We sell at the Martinsburg Farmers Market every Saturday, and now right here online. Every jar is extracted, filtered, and packed by hand in our small-batch facility. No heating, no blending, no additives — just pure Appalachian honey.",

  mission:
    "To bring the purest, most flavorful honey from our Appalachian hives to your family's table — while practicing sustainable beekeeping that supports healthy bee populations.",

  values: [
    {
      title: "Raw & Unprocessed",
      description:
        "We never heat or ultra-filter our honey. Every jar retains the natural pollen, enzymes, and antioxidants that make raw honey so special.",
    },
    {
      title: "Small-Batch Quality",
      description:
        "We manage every step ourselves — from hive to jar. Each batch is hand-extracted, strained, and bottled in small quantities so we can guarantee freshness.",
    },
    {
      title: "Sustainable Beekeeping",
      description:
        "Our bees are treatment-free and forage on pesticide-free land. We leave plenty of honey for the hive and never take more than the bees can spare.",
    },
    {
      title: "Local & Seasonal",
      description:
        "Our honey tastes like the Shenandoah Valley because that's exactly where it comes from. The flavor changes with the seasons as different wildflowers bloom.",
    },
  ],

  // -------------------------------------------------------------------------
  // Team Members
  // -------------------------------------------------------------------------
  team: [
    {
      name: "Helen Carter",
      role: "Co-Founder & Head Beekeeper",
      bio: "Helen fell in love with beekeeping after attending a workshop at the local extension office. She manages all 40 hives and handles extraction, bottling, and quality control. She's a certified Master Beekeeper through the Eastern Apicultural Society.",
      image: "/images/team/helen-carter.svg",
    },
    {
      name: "Jim Carter",
      role: "Co-Founder & Operations",
      bio: "Jim handles the business side — orders, shipping, and the farmers market booth. A retired teacher, he brings the same patience and attention to detail to running the shop. He also builds all our hive equipment by hand.",
      image: "/images/team/jim-carter.svg",
    },
    {
      name: "Maya Reeves",
      role: "Shop Manager & Beekeeper Apprentice",
      bio: "Maya joined the team in 2023 and quickly became indispensable. She manages online orders, creates our infused honey recipes, and is learning the art of beekeeping from Helen. She's the one who answers your emails!",
      image: "/images/team/maya-reeves.svg",
    },
  ],

  // -------------------------------------------------------------------------
  // Testimonials
  // -------------------------------------------------------------------------
  testimonials: [
    {
      name: "Sarah Jennings",
      location: "Shepherdstown, WV",
      quote:
        "I've been buying honey from Helen and Jim at the farmers market for two years. The wildflower honey is incredible — you can actually taste the seasons. Nothing at the grocery store even comes close.",
      rating: 5,
      product: "Wildflower Raw Honey",
    },
    {
      name: "Marcus Thompson",
      location: "Charles Town, WV",
      quote:
        "Ordered the hot pepper honey on a whim and now I put it on everything — pizza, fried chicken, even in my cocktails. It's the perfect balance of sweet and heat. Already on my third jar.",
      rating: 5,
      product: "Hot Pepper Infused Honey",
    },
    {
      name: "Linda Park",
      location: "Martinsburg, WV",
      quote:
        "Bought the beeswax candle set as a gift and ended up keeping them for myself. They smell amazing and burn so much cleaner than regular candles. Beautiful packaging too.",
      rating: 5,
      product: "Beeswax Candle Set",
    },
    {
      name: "James & Carol Whitfield",
      location: "Hagerstown, MD",
      quote:
        "We drive over from Maryland just to visit their booth at the market. The buckwheat honey is our favorite — dark, rich, and perfect for baking. The Carters are wonderful people doing things the right way.",
      rating: 5,
      product: "Buckwheat Raw Honey",
    },
  ],

  // -------------------------------------------------------------------------
  // Shipping
  // -------------------------------------------------------------------------
  shipping: {
    domestic: "We ship to all 50 US states via USPS Priority Mail.",
    processing: "Orders are packed and shipped within 1–2 business days.",
    carriers: ["USPS Priority Mail", "USPS Priority Mail Express"],
    freeShippingMinimum: 5000,   // $50.00 in cents
    flatRateAmount: 599,          // $5.99 in cents
    details:
      "All orders are carefully packed to prevent breakage during shipping. Honey jars are wrapped in bubble wrap and shipped in sturdy boxes.\n\n**Free Shipping** on orders of $50 or more. Orders under $50 ship for a flat rate of $5.99.\n\n**Processing Time:** We pack and ship orders within 1–2 business days (Monday through Friday). Orders placed on weekends or holidays are shipped the next business day.\n\n**Delivery Time:** USPS Priority Mail typically delivers in 2–3 business days after shipment.\n\n**Tracking:** You'll receive a shipping confirmation email with a tracking number as soon as your order ships.\n\n**Shipping During Hot Weather:** During summer months (June–September), we may add insulated packaging at no extra charge to protect honey quality during transit.\n\nWe currently ship within the United States only. For international inquiries, please contact us.",
  },

  // -------------------------------------------------------------------------
  // Return Policy
  // -------------------------------------------------------------------------
  returns: {
    window: "30 days",
    details:
      "We want you to be completely happy with your purchase. If something isn't right, we'll make it right.\n\n**Damaged or Defective Items:** If your order arrives damaged or defective, contact us within 7 days with a photo of the damage. We'll send a free replacement or issue a full refund — your choice.\n\n**Unsatisfied with Your Purchase:** If you're not happy with a product for any reason, contact us within 30 days of delivery. We'll work with you to find a solution — whether that's an exchange, store credit, or a refund.\n\n**How to Start a Return:**\n1. Email us at hello@martinsburghoney.com with your order number\n2. Describe the issue (photos help for damaged items)\n3. We'll respond within 1 business day with next steps\n\n**Refunds:** Refunds are processed within 3–5 business days and returned to your original payment method.\n\n**Non-Returnable Items:** For food safety reasons, opened food products cannot be returned unless they are defective. Unopened items may be returned in their original packaging.",
  },

  // -------------------------------------------------------------------------
  // SEO Settings
  // -------------------------------------------------------------------------
  seo: {
    titleTemplate: "%s | Martinsburg Honey Co.",
    defaultDescription:
      "Martinsburg Honey Co. — pure, raw Appalachian honey and natural bee products from the Shenandoah Valley. Shop wildflower honey, infused honey, beeswax candles, and more.",
    siteUrl: "https://www.martinsburghoney.com",
    ogImage: "/images/og-default.svg",
  },

  // -------------------------------------------------------------------------
  // Google Maps Embed (optional)
  // -------------------------------------------------------------------------
  googleMapsEmbedUrl: "",

  // -------------------------------------------------------------------------
  // Contact Form
  // -------------------------------------------------------------------------
  contactReasons: [
    "General Question",
    "Wholesale Inquiry",
    "Custom Gift Sets",
    "Shipping Question",
    "Returns & Exchanges",
    "Other",
  ],

  contactForm: {
    recipientEmail: "hello@martinsburghoney.com",
    subjectPrefix: "[Website]",
  },

  // -------------------------------------------------------------------------
  // Footer Settings
  // -------------------------------------------------------------------------
  footer: {
    copyrightHolder: "Martinsburg Honey Co.",
    showPoweredBy: false,
  },
};

export default storeConfig;
