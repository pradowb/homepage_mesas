import type { Dictionary, Emphasis } from "./pt";

/** English copy (British spelling). Must keep exactly the same shape as `pt.ts`. */
export const en: Dictionary = {
  meta: {
    title: "Solid wood and resin tables, handmade in Portugal",
    description:
      "Portuguese workshop making tables in solid wood and epoxy resin. One-of-a-kind pieces ready to ship, and made-to-measure tables for homes, architects and interior designers.",
  },

  site: {
    descriptor: "Table workshop",
    heroAlt:
      "White Resin Table with Pine Cones: pale solid wood with a central band of translucent white resin and three embedded pine cones, in natural light",
  },

  whatsapp: {
    general: "Hello, I'd like to know more about your tables.",
    order: "Hello, I'd like to order a made-to-measure table.\nType of table:\nDimensions:\nCity:",
    buy: (table: string) => `Hello, I'm interested in the ${table}. Is it still available?`,
  },

  a11y: {
    skip: "Skip to content",
    newWindow: "opens in a new window",
  },

  language: {
    label: "Language",
    names: { pt: "Português", en: "English" },
  },

  announcement: {
    primary: "Delivery and installation across mainland Portugal",
    secondary: "One-of-a-kind pieces, handmade in our workshop",
  },

  nav: [
    { href: "/#prontas", label: "Ready to ship" },
    { href: "/#sob-medida", label: "Made to measure" },
    { href: "/#materiais", label: "Materials" },
    { href: "/#processo", label: "Process" },
    { href: "/#atelie", label: "The Workshop" },
  ],

  header: {
    home: "home page",
    mainNav: "Main",
    mobileNav: "Menu",
    menu: "Menu",
    close: "Close",
    whatsapp: "Chat on WhatsApp",
  },

  footer: {
    tagline: "Tables in solid wood and epoxy resin, designed and handmade in Portugal.",
    navTitle: "Navigation",
    links: [
      { href: "/#prontas", label: "Ready to ship" },
      { href: "/#sob-medida", label: "Made to measure" },
      { href: "/#materiais", label: "Materials" },
      { href: "/#processo", label: "Process" },
      { href: "/#atelie", label: "The Workshop" },
      { href: "/#faq", label: "FAQ" },
      { href: "/#contacto", label: "Contact" },
    ],
    contacts: "Contact",
    legal: {
      privacy: "Privacy",
      complaints: "Complaints Book",
    },
    whatsappFloat: "Chat on WhatsApp",
  },

  hero: {
    eyebrow: ["Workshop in Portugal", "One-of-a-kind pieces"],
    lines: ["Wood,", "resin and", "time."],
    intro:
      "Tables in solid wood and epoxy resin, designed and handmade in our workshop. Ready to ship, or made to measure for your space.",
    primary: "View ready-made tables",
    secondary: "Order my table",
  },

  ready: {
    label: "Ready to ship",
    title: ["Ready to ", "ship", "."] as Emphasis,
    intro:
      "Each table exists as a single piece. Once sold, it is never made the same way again — the original slab cannot be repeated.",
  },

  product: {
    unique: "One of a kind",
    sold: "Sold",
    dimensions: "Dimensions",
    wood: "Wood",
    buy: "Buy via WhatsApp",
    ariaBuy: (title: string) => `Buy ${title} via WhatsApp`,
    ariaSold: (title: string) => `${title} — sold`,
    imageOf: (i: number, n: number) => `View image ${i} of ${n}`,
  },

  bespoke: {
    label: "Made to measure",
    title: ["Designed for ", "your", " space."] as Emphasis,
    imageAlt: "Coffee table in solid wood and translucent resin with dried flowers, with black steel legs, in a living room with a slatted wall panel",
    intro:
      "We start from the measurements, the light and the way you live in the room. You choose the slab, the wood and the resin finish with us — and receive a table that exists only in your home.",
    steps: [
      {
        title: "Tell us about the space",
        text: "Measurements, use and references. You can send floor plans or photos of the room.",
      },
      {
        title: "Proposal and samples",
        text: "Technical drawing, choice of slab, and wood and resin samples for your approval.",
      },
      {
        title: "Production and installation",
        text: "The table is made in our workshop and installed by us. You follow every stage through photos.",
      },
    ],
    order: "Order my table",
    professionals:
      "Architects and interior designers: we prepare technical drawings and physical samples for your project.",
  },

  materials: {
    label: "Materials",
    title: ["The material ", "decides", "."] as Emphasis,
    intro:
      "We work with only a few woods, all solid and responsibly sourced, and four resin finishes designed to complement them — never to compete with them.",
    woodsTitle: "Woods",
    resinsTitle: "Resin finishes",
    woods: [
      { name: "European walnut", note: "Warm tone and expressive grain. Our signature wood.", alt: "European walnut sample, close-up of the grain" },
      { name: "Oak", note: "Dense and stable, with an open grain. Ages with dignity.", alt: "Oak sample, close-up of the grain" },
      { name: "Chestnut", note: "A wood of Portuguese tradition, full of knots and character.", alt: "Chestnut sample with a natural knot" },
      { name: "Ash", note: "Pale and supple, ideal for slender lines and natural finishes.", alt: "Pale ash sample, close-up of the grain" },
    ],
    resins: [
      { name: "White", note: "Milky and translucent. Reveals whatever is suspended within.", alt: "Pine cone suspended in translucent white epoxy resin between wooden slabs" },
      { name: "Blue", note: "Intense, deep colour that becomes the heart of the piece.", alt: "Textured blue epoxy resin between two solid wood slabs" },
      { name: "Black", note: "Deep and glossy. Brings out the natural lines of the wood.", alt: "Band of glossy black epoxy resin between light solid wood" },
      { name: "Custom colour", note: "We develop the shade with you, working from physical samples.", alt: "Aqua-green epoxy resin, an example of a colour developed to order" },
    ],
  },

  process: {
    label: "Craft process",
    title: ["From trunk to ", "table", "."] as Emphasis,
    intro: "Five stages, all carried out in the workshop by the same hands. It is a slow process — and that is why our tables last.",
    step: "Stage",
    steps: [
      {
        title: "Selecting the slab",
        text: "We choose each slab by hand, for its grain, its knots and the way the tree grew.",
        alt: "Solid wood slab with a live edge over five labelled wood samples (walnut, oak, ash, teak and European oak), with stacked boards in the workshop",
      },
      {
        title: "Drying and stabilising",
        text: "The wood dries slowly to the right moisture content, so it won't warp in your home.",
        alt: "Tabletop of wooden slabs with translucent white resin already poured, pine cones and pine sprigs inside, stabilising on protective paper",
      },
      {
        title: "Cutting and joining",
        text: "We cut, plane and join the slabs, keeping the live edge wherever it makes sense.",
        alt: "Craftsman in a respirator and safety glasses flattening a wood and resin tabletop with a router on guide rails, while another person vacuums the sawdust",
      },
      {
        title: "Pouring the resin",
        text: "The resin is poured in thin layers and cures over several days, unhurried, so it stays stable.",
        alt: "Craftsman wearing a respirator and gloves pouring amber resin from a bucket into a wooden mould in the workshop",
      },
      {
        title: "Finishing and delivery",
        text: "Progressive sanding, natural oil and a final inspection. Then we install the piece ourselves.",
        alt: "Sanding a board with magenta resin in the workshop",
      },
    ],
  },

  atelier: {
    label: "The Workshop",
    title: ["Small, ", "by choice", "."] as Emphasis,
    imageAlt: "Table with white resin and pine cones in production in the workshop, with the craftsman in the background",
    paragraphs: [
      "We are a woodworking workshop in Portugal. We make only a few tables each year, from the first cut to the final finish, so that each one gets the time it needs.",
      "We work with solid wood and resin the way one works with stone: respecting what the material already is, and intervening only where necessary.",
    ],
    // REVER (dono): preencher. Enquanto ficarem entre [ ], a linha não aparece.
    founded: "Founded",
    foundedValue: "[Year]",
    location: "Location",
    locationValue: "[Location]",
    visit: "Visit the workshop, by appointment",
  },

  faq: {
    label: "Frequently asked questions",
    title: ["Before you ", "decide", "."] as Emphasis,
    items: [
      {
        q: "How long does a made-to-order table take?",
        a: "It depends on the piece and the wood available. We always give a fixed lead time in the quote.",
      },
      {
        q: "Are the ready-made tables really one of a kind?",
        a: "Yes. Every table in the ready-made collection exists as a single piece. Once sold, it leaves the shop and is never made the same way again, because the original slab cannot be repeated.",
      },
      {
        q: "Do you deliver and install outside mainland Portugal?",
        a: "We deliver and install with our own team across mainland Portugal. For the islands and other countries, we prepare a separate shipping quote.",
      },
      {
        q: "Does the resin turn yellow over time?",
        a: "We use UV-protected resins made for furniture. Even so, we recommend avoiding prolonged direct sunlight, as with any solid wood.",
      },
      {
        q: "How should I care for the table?",
        a: "A soft, slightly damp cloth is all you need day to day. Avoid abrasive products and use coasters or mats for hot objects. Every table comes with a care guide and maintenance oil.",
      },
      {
        q: "Do you work with architects and interior designers?",
        a: "Yes, often. We prepare technical drawings and physical samples, and follow the project on site. Get in touch to learn about our trade terms.",
      },
      {
        q: "Can I visit the workshop?",
        a: "Yes, by prior appointment. It is the best way to see the slabs available and choose the wood for your table.",
      },
    ],
  },

  cta: {
    label: "Contact",
    title: ["Start with a ", "conversation", "."] as Emphasis,
    talkTitle: "Talk to us",
    talkText: "Send us the measurements of your space or a photo — we'll reply on WhatsApp.",
    whatsapp: "Chat on WhatsApp",
  },

  // REVER (dono): ver as notas em pt.ts → privacy. Manter as duas versões alinhadas.
  privacy: {
    metaTitle: "Privacy policy",
    label: "Privacy",
    title: ["Privacy ", "policy", "."] as Emphasis,
    intro: "This page explains what personal data we process when you visit this website or talk to us on WhatsApp.",
    sections: [
      {
        title: "Who we are",
        paragraphs: ["The controller of your data is the Rivora workshop, which designs and makes tables in Portugal."],
      },
      {
        title: "Data we collect",
        paragraphs: [
          "This website has no forms, customer accounts or shopping basket, and does not ask you for personal data.",
          "When you contact us on WhatsApp, we receive your phone number, your profile name and the content of any messages you choose to send, such as measurements, photos of your space or your city.",
        ],
      },
      {
        title: "How we use it",
        paragraphs: [
          "We use this data only to reply to your request, prepare proposals and, if you go ahead, make, deliver and install your table. We do not sell it or use it for advertising.",
        ],
      },
      {
        title: "WhatsApp",
        paragraphs: [
          "When you tap a WhatsApp button, you leave this website. WhatsApp is a service of WhatsApp Ireland Limited, which processes conversation data under its own privacy policy.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: ["This website does not use advertising or analytics cookies."],
      },
      {
        title: "Retention",
        paragraphs: [
          "We keep conversations and order data only for as long as needed to answer your request and meet legal obligations, such as tax requirements.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to access, correct or erase your data, restrict its processing or object to it, by sending us a message on WhatsApp.",
          "You can also lodge a complaint with the Portuguese data protection authority, the Comissão Nacional de Proteção de Dados (CNPD).",
        ],
      },
    ],
    contact: "Chat on WhatsApp",
    back: "Back to the home page",
  },

  notFound: {
    eyebrow: "Page not found",
    title: ["This page ", "doesn't exist", "."] as Emphasis,
    back: "Back to the home page",
  },
};
