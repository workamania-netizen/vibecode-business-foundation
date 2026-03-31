// =============================================================================
// BUSINESS CONFIGURATION — Edit this file to customize your website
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

export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  features: string[];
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
  service: string;
}

export interface BusinessConfig {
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
  // Change these values and all buttons, headings, backgrounds update automatically.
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

  // Services
  services: Service[];

  // Team
  team: TeamMember[];

  // Testimonials
  testimonials: Testimonial[];

  // SEO
  seo: {
    titleTemplate: string;
    defaultDescription: string;
    siteUrl: string;
    ogImage: string;
  };

  // Google Maps (optional — leave empty string to show address text instead)
  googleMapsEmbedUrl: string;

  // Contact Form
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
// YOUR BUSINESS DATA — Edit everything below this line
// =============================================================================

const businessConfig: BusinessConfig = {
  // -------------------------------------------------------------------------
  // Business Identity
  // -------------------------------------------------------------------------
  name: "Mountain State Heating & Cooling",
  tagline: "Keeping Martinsburg Comfortable Since 2005",
  description:
    "Mountain State Heating & Cooling is the Eastern Panhandle's most trusted HVAC contractor. We provide reliable heating, cooling, and indoor air quality services for homes and businesses in Martinsburg, WV and surrounding areas.",
  logo: "/images/logo.svg",
  favicon: "/favicon.ico",

  // -------------------------------------------------------------------------
  // Contact Information
  // -------------------------------------------------------------------------
  phone: "(304) 555-0187",
  email: "info@mountainstateheating.com",
  address: {
    street: "245 W King St",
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
    { day: "Monday", open: "7:00 AM", close: "6:00 PM" },
    { day: "Tuesday", open: "7:00 AM", close: "6:00 PM" },
    { day: "Wednesday", open: "7:00 AM", close: "6:00 PM" },
    { day: "Thursday", open: "7:00 AM", close: "6:00 PM" },
    { day: "Friday", open: "7:00 AM", close: "6:00 PM" },
    { day: "Saturday", open: "8:00 AM", close: "2:00 PM" },
    { day: "Sunday", open: "", close: "", closed: true },
  ],

  // -------------------------------------------------------------------------
  // Theme Colors
  // -------------------------------------------------------------------------
  // These colors are applied as CSS custom properties and drive the entire
  // site design. Change them here and all buttons, headings, backgrounds,
  // and accents update automatically.
  //
  // Tips:
  //   - primary: your main brand color (buttons, links, headings)
  //   - secondary: a complementary color (secondary buttons, highlights)
  //   - accent: an eye-catching color for calls-to-action and badges
  //   - dark: used for dark backgrounds like the footer and header
  //   - light: used for light section backgrounds and cards
  colors: {
    primary: "#1e40af",    // Deep professional blue
    secondary: "#0f766e",  // Teal green
    accent: "#dc2626",     // Action red — for CTAs and emergency highlights
    dark: "#1e293b",       // Slate dark — header, footer backgrounds
    light: "#f8fafc",      // Soft off-white — section backgrounds
  },

  // -------------------------------------------------------------------------
  // Social Media Links
  // -------------------------------------------------------------------------
  social: [
    { platform: "facebook", url: "https://facebook.com/mountainstateheating" },
    { platform: "google", url: "https://g.page/mountainstateheating" },
    { platform: "yelp", url: "https://yelp.com/biz/mountain-state-heating-martinsburg" },
    { platform: "instagram", url: "https://instagram.com/mountainstateheating" },
  ],

  // -------------------------------------------------------------------------
  // About — Story, Mission & Values
  // -------------------------------------------------------------------------
  story:
    "Mountain State Heating & Cooling was founded in 2005 by Bob Mitchell, a Martinsburg native and third-generation tradesman. What started as a one-truck operation has grown into a full-service HVAC company serving the entire Eastern Panhandle. Bob built this company on a simple idea: treat every home like it's your own. That means showing up on time, explaining the work in plain language, and never recommending a repair that isn't necessary. Today, our team of certified technicians carries on that tradition — delivering honest, dependable heating and cooling service to our neighbors in Martinsburg, Shepherdstown, Charles Town, and beyond.",

  mission:
    "To keep every home and business in the Eastern Panhandle comfortable, safe, and energy-efficient — with honest service you can count on.",

  values: [
    {
      title: "Honesty First",
      description:
        "We'll never recommend work you don't need. Our technicians explain every option clearly so you can make the best decision for your home and budget.",
    },
    {
      title: "On-Time, Every Time",
      description:
        "We respect your time. Our team arrives in the scheduled window, calls ahead, and gets the job done efficiently.",
    },
    {
      title: "Licensed & Insured",
      description:
        "Every technician on our team is EPA-certified, NATE-certified, and fully insured. Your home is in good hands.",
    },
    {
      title: "Community Roots",
      description:
        "We live and work right here in Martinsburg. We sponsor the local little league, support the Martinsburg-Berkeley County Chamber, and believe in giving back.",
    },
  ],

  // -------------------------------------------------------------------------
  // Services
  // -------------------------------------------------------------------------
  services: [
    {
      slug: "heating-repair",
      name: "Heating Repair",
      shortDescription:
        "Fast, reliable furnace and heating system repairs to keep your home warm all winter.",
      fullDescription:
        "When your furnace stops working on the coldest night of the year, you need a team that answers the phone and shows up fast. Our heating repair technicians diagnose the problem quickly and carry the most common parts on our trucks so most repairs are completed in a single visit. We service all major brands including Carrier, Lennox, Trane, Rheem, and Goodman. Whether it's a faulty ignitor, a blown blower motor, or a cracked heat exchanger, we'll get your heat back on and explain exactly what happened — in plain English, not technician jargon.",
      icon: "🔧",
      image: "/images/services/heating-repair.svg",
      features: [
        "Same-day service available",
        "All major furnace brands serviced",
        "Upfront pricing — no surprise charges",
        "90-day warranty on all repairs",
        "Licensed, EPA-certified technicians",
      ],
    },
    {
      slug: "ac-installation",
      name: "AC Installation",
      shortDescription:
        "Professional air conditioning installation sized right for your home and budget.",
      fullDescription:
        "A properly sized and installed air conditioning system is the difference between comfort and frustration. Our installation team starts with a detailed load calculation of your home — measuring square footage, insulation, window exposure, and more — so we recommend exactly the right unit. No overselling, no undersizing. We install Carrier, Lennox, and Goodman systems with options for every budget. Every installation includes a full test-run, airflow balancing, and a walkthrough so you know how to use your new system. Plus, we handle all permits and inspections.",
      icon: "❄️",
      image: "/images/services/ac-installation.svg",
      features: [
        "Free in-home estimates",
        "Manual J load calculation included",
        "Energy-efficient options (up to 20+ SEER)",
        "All permits and inspections handled",
        "10-year manufacturer warranty",
        "Financing available",
      ],
    },
    {
      slug: "hvac-maintenance",
      name: "HVAC Maintenance",
      shortDescription:
        "Annual tune-ups that prevent breakdowns, lower energy bills, and extend equipment life.",
      fullDescription:
        "The best way to avoid an expensive repair is to prevent it in the first place. Our annual maintenance plans include a comprehensive inspection and tune-up of your heating and cooling systems. We clean coils, check refrigerant levels, test safety controls, lubricate moving parts, and replace filters. Regular maintenance keeps your system running at peak efficiency — which means lower monthly energy bills and fewer surprise breakdowns. Our Comfort Club members also get priority scheduling and 15% off any repairs.",
      icon: "🛠️",
      image: "/images/services/hvac-maintenance.svg",
      features: [
        "Comprehensive system inspection",
        "Coil cleaning and filter replacement",
        "Refrigerant level check",
        "Priority scheduling for members",
        "15% discount on future repairs",
        "Spring and fall tune-up visits",
      ],
    },
    {
      slug: "duct-cleaning",
      name: "Duct Cleaning",
      shortDescription:
        "Professional air duct cleaning for better indoor air quality and system efficiency.",
      fullDescription:
        "Over time, your air ducts accumulate dust, pet dander, mold spores, and other contaminants that circulate through your home every time your HVAC system runs. Professional duct cleaning removes these pollutants, improving your indoor air quality and helping your system run more efficiently. Our team uses truck-mounted vacuum equipment and rotary brush tools to thoroughly clean your entire duct system. We also inspect for leaks, damage, and insulation problems that could be costing you money. Recommended every 3-5 years, or after renovations, pest issues, or moving into a new home.",
      icon: "💨",
      image: "/images/services/duct-cleaning.svg",
      features: [
        "Truck-mounted vacuum equipment",
        "Complete supply and return duct cleaning",
        "Vent cover cleaning included",
        "Before and after photos provided",
        "Duct inspection for leaks and damage",
        "Improves air quality and efficiency",
      ],
    },
    {
      slug: "heat-pump-services",
      name: "Heat Pump Services",
      shortDescription:
        "Installation, repair, and maintenance for energy-efficient heat pump systems.",
      fullDescription:
        "Heat pumps are one of the most energy-efficient ways to heat and cool your home, and they're an excellent choice for the Eastern Panhandle's moderate climate. We install, repair, and maintain all types of heat pump systems — including traditional air-source heat pumps, ductless mini-splits, and hybrid dual-fuel systems. Whether you're looking to replace an aging system or add efficient heating and cooling to a room addition, garage, or sunroom, our team will help you find the right solution. We're a Mitsubishi Diamond Contractor and Carrier Authorized Dealer.",
      icon: "🔄",
      image: "/images/services/heat-pump-services.svg",
      features: [
        "Air-source and ductless mini-split options",
        "Hybrid dual-fuel system installation",
        "Mitsubishi Diamond Contractor",
        "Carrier Authorized Dealer",
        "Rebate and incentive assistance",
        "Year-round heating and cooling in one system",
      ],
    },
    {
      slug: "emergency-repair",
      name: "24/7 Emergency Repair",
      shortDescription:
        "Round-the-clock emergency HVAC service when you need help most — nights, weekends, and holidays.",
      fullDescription:
        "Heating and cooling emergencies don't wait for business hours, and neither do we. Our emergency repair line is staffed 24 hours a day, 7 days a week, 365 days a year. When you call, you talk to a real person — not a voicemail. We dispatch a certified technician to your home as quickly as possible, and our trucks are stocked with the most common parts so we can get your system running again fast. Whether it's a furnace that quit at 2 AM in January or an AC that died during a July heat wave, Mountain State Heating & Cooling has your back.",
      icon: "🚨",
      image: "/images/services/emergency-repair.svg",
      features: [
        "Available 24/7/365",
        "Real person answers your call",
        "Fast dispatch to your home",
        "Fully stocked service trucks",
        "No hidden overtime charges",
        "Serving the entire Eastern Panhandle",
      ],
    },
  ],

  // -------------------------------------------------------------------------
  // Team Members
  // -------------------------------------------------------------------------
  team: [
    {
      name: "Bob Mitchell",
      role: "Owner & Lead Technician",
      bio: "Bob founded Mountain State Heating & Cooling in 2005 after 15 years working for a national HVAC chain. A Martinsburg native and graduate of Martinsburg High School, he holds NATE certification in air conditioning, heat pumps, and gas heating. When he's not on a service call, you'll find him coaching little league or fishing at Sleepy Creek.",
      image: "/images/team/bob-mitchell.svg",
    },
    {
      name: "Sarah Mitchell",
      role: "Office Manager",
      bio: "Sarah keeps the office running smoothly — scheduling appointments, handling billing, and making sure every customer feels like family. She's been with the company since day one and is usually the friendly voice you hear when you call.",
      image: "/images/team/sarah-mitchell.svg",
    },
    {
      name: "Jake Torres",
      role: "Senior Technician",
      bio: "Jake joined our team in 2012 and quickly became one of the most requested technicians in the Eastern Panhandle. He's EPA 608 Universal certified and specializes in heat pump systems and ductless mini-splits. Customers appreciate his patience in explaining repairs clearly.",
      image: "/images/team/jake-torres.svg",
    },
  ],

  // -------------------------------------------------------------------------
  // Testimonials
  // -------------------------------------------------------------------------
  testimonials: [
    {
      name: "Margaret Thompson",
      location: "Martinsburg, WV",
      quote:
        "Our furnace went out on the coldest night in December. Bob had a technician at our house within an hour and the heat was back on before bedtime. I can't say enough good things about this company.",
      rating: 5,
      service: "Emergency Repair",
    },
    {
      name: "David Park",
      location: "Shepherdstown, WV",
      quote:
        "We got three quotes for a new AC system. Mountain State was the most thorough — they actually measured our house and explained why we needed a specific size unit. The other guys just eyeballed it. Fair price, great installation.",
      rating: 5,
      service: "AC Installation",
    },
    {
      name: "Lisa Hernandez",
      location: "Charles Town, WV",
      quote:
        "I've been on their maintenance plan for four years now. My energy bills are lower, and I haven't had a single breakdown. Jake is always professional and explains everything he's doing. Highly recommend.",
      rating: 5,
      service: "HVAC Maintenance",
    },
    {
      name: "Tom & Carol Webber",
      location: "Martinsburg, WV",
      quote:
        "Honest, reliable, and fairly priced. We've used Mountain State for everything from duct cleaning to a full heat pump installation. They treat you right — like the old-fashioned businesses used to.",
      rating: 5,
      service: "Heat Pump Services",
    },
  ],

  // -------------------------------------------------------------------------
  // SEO Settings
  // -------------------------------------------------------------------------
  seo: {
    titleTemplate: "%s | Mountain State Heating & Cooling",
    defaultDescription:
      "Mountain State Heating & Cooling provides reliable HVAC services in Martinsburg, WV and the Eastern Panhandle. Heating repair, AC installation, maintenance, and 24/7 emergency service.",
    siteUrl: "https://www.mountainstateheating.com",
    ogImage: "/images/og-default.svg",
  },

  // -------------------------------------------------------------------------
  // Google Maps Embed (optional)
  // -------------------------------------------------------------------------
  // To get this URL: go to Google Maps, search your address, click "Share",
  // choose "Embed a map", and copy the URL from the src="" attribute.
  // Leave as empty string to just show the address text instead.
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3074.!2d-77.9639!3d39.4562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDI3JzIyLjMiTiA3N8KwNTcnNTAuMCJX!5e0!3m2!1sen!2sus!4v1",

  // -------------------------------------------------------------------------
  // Contact Form Settings
  // -------------------------------------------------------------------------
  contactForm: {
    recipientEmail: "info@mountainstateheating.com",
    subjectPrefix: "[Website Inquiry]",
  },

  // -------------------------------------------------------------------------
  // Footer Settings
  // -------------------------------------------------------------------------
  footer: {
    copyrightHolder: "Mountain State Heating & Cooling",
    showPoweredBy: false,
  },
};

export default businessConfig;
