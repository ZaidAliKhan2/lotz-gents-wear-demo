import { assetPath } from "./utils";

/**
 * Reuse this catalog by replacing business details, links, palette, fonts and
 * image entries here. Replace the sample products in data/products.ts.
 * Put permitted image files under public/lotz and update their src and alt.
 * Load a different next/font face in lib/fonts.ts when changing typography.
 * The orderWhatsappNumber field controls all outgoing WhatsApp links.
 */
export type Artwork = { src: string; alt: string; placeholder?: boolean; illustrative?: boolean; studio?: boolean; fit?: "contain" | "cover"; position?: string };
export function placeholderId(query: string) {
  return query.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function placeholder(query: string, width = 600, height = 650): Artwork {
  return {
    src: assetPath(`/placeholder.svg?height=${height}&width=${width}&query=${encodeURIComponent(query)}#${placeholderId(query)}`),
    alt: `Illustrated placeholder for ${query.toLowerCase()}`,
    placeholder: true,
  };
}

export const lotzImages: Record<"storefront" | "blackTee" | "burgundyShirt" | "blackShirt", Artwork> = {
  storefront: { src: assetPath("/lotz/lotz-storefront.webp"), alt: "LOTZ Gentswear yellow sign and storefront", position: "center 42%" },
  blackTee: { src: assetPath("/lotz/black-back-print-tee.webp"), alt: "Black oversized T-shirt with a purple and red back print", fit: "contain" },
  burgundyShirt: { src: assetPath("/lotz/burgundy-button-down.webp"), alt: "Burgundy long-sleeve button-down shirt", fit: "contain" },
  blackShirt: { src: assetPath("/lotz/black-button-down.webp"), alt: "Black long-sleeve button-down shirt", fit: "contain" },
};

function studioPhoto(file: string, alt: string): Artwork {
  return { src: assetPath(`/lotz/studio/${file}.webp`), alt, fit: "contain", studio: true };
}

function featurePhoto(image: Artwork, position: string): Artwork {
  return { ...image, fit: "cover", position };
}

function categoryIllustration(src: string, alt: string): Artwork {
  return { src, alt, illustrative: true };
}

export const studioImages = {
  contrastTee: studioPhoto("black-contrast-sleeve-tee", "Black graphic T-shirt with a contrasting white sleeve panel"),
  blueButterfly: studioPhoto("blue-butterfly-tee", "Blue T-shirt with a white butterfly print"),
  blackButterfly: studioPhoto("black-butterfly-tee", "Black T-shirt with a white butterfly print"),
  whiteCrest: studioPhoto("white-crest-tee", "White T-shirt with a black crest and chest lettering"),
  oliveEagle: studioPhoto("olive-eagle-tee", "Olive T-shirt with a large eagle graphic on the back"),
  greyTrousers: studioPhoto("grey-drawstring-trousers", "Light grey straight-leg drawstring trousers"),
  brownTrousers: studioPhoto("brown-drawstring-trousers", "Brown straight-leg drawstring trousers"),
  charcoalJoggers: studioPhoto("charcoal-joggers", "Charcoal drawstring joggers with cuffed hems"),
  stoneTrousers: studioPhoto("stone-drawstring-trousers", "Stone-coloured straight-leg drawstring trousers"),
};

const zipCollarDetail: Artwork = {
  src: assetPath("/lotz/studio/burgundy-zip-collar-detail.webp"),
  alt: "Collar and zip detail of a burgundy polo",
};

export const siteConfig = {
  business: {
    name: "LOTZ Gents Wear",
    nameShort: "LOTZ",
    wordmarkDetail: "GENTS WEAR",
    tagline: "Dress sharp.\nOpen till late.",
    description: "Men’s wear and accessories in International City, Dubai. Drop by the shop or enquire on WhatsApp for pickup or delivery.",
    address: {
      primary: "China Cluster D-06, International City, Dubai, UAE",
      alternate: "Warsan First, Dubai International City, Dubai, UAE",
    },
    phone: "+971 52 478 1212",
    phoneHref: "tel:+971524781212",
    displayWhatsappNumber: "+971 52 478 1212",
    // Override this field with your test number (international digits only).
    orderWhatsappNumber: "971524781212",
    whatsappGreeting: "Hi LOTZ Gents Wear! I’d like to ask about",
    hours: "Open late, closes 1 AM",
    hoursNote: "Confirm daily hours on WhatsApp",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Lotz%20Gents%20Wear%2C%20Dubai&query_place_id=ChIJt4LGlllhXz4RJUiHSct9e4s",
    instagramUrl: "https://www.instagram.com/lotz_dxb/",
    rating: 4.9,
    reviewCount: 18,
  },
  logo: {
    lockup: assetPath("/lotz/brand/lockup-on-dark.svg"),
    favicon: assetPath("/lotz/brand/favicon.ico"),
    openGraph: assetPath("/lotz/collection-preview.jpg"),
    origin: "https://demo.auroveon.com",
  },
  theme: {
    colors: {
      "--ink": "#11110f", "--ink-deep": "#0b0b0a", "--panel": "#1b1a16",
      "--edge": "#464137", "--paper": "#f4f0e6", "--paper-deep": "#e6dfd0",
      "--muted": "#bdb4a3", "--muted-dark": "#5d564b", "--signal": "#f4c748",
      "--signal-hover": "#ffda66", "--green": "#96dfa7", "--green-hover": "#b5eac1",
      "--danger": "#ff9f91", "--white": "#ffffff", "--shade": "#000000",
    },
    fonts: { "--display": "var(--font-display), Impact, sans-serif", "--body": "var(--font-body), Arial, sans-serif" },
  },
  seo: {
    title: "LOTZ Gents Wear | Men’s wear shop in International City, Dubai",
    description: "Explore the LOTZ Gents Wear sample catalog for men’s clothing and accessories in International City, Dubai. Enquire about pickup or delivery on WhatsApp.",
  },
  hero: {
    eyebrow: "MEN’S WEAR  /  INTERNATIONAL CITY, DUBAI",
    background: lotzImages.storefront,
    images: [featurePhoto(studioImages.blueButterfly, "center 46%"), featurePhoto(studioImages.oliveEagle, "center 45%")],
    artworkLabel: "Illustrated sample imagery",
    trust: ["Open late", "Delivery available", "Men’s wear and accessories"],
  },
  categories: [
    { id: "tees", name: "T-Shirts", image: featurePhoto(studioImages.contrastTee, "center 36%") },
    { id: "polos", name: "Polos", image: zipCollarDetail },
    { id: "shirts", name: "Shirts", image: lotzImages.burgundyShirt },
    { id: "bottoms", name: "Jeans and Joggers", image: featurePhoto(studioImages.stoneTrousers, "center 29%") },
    { id: "caps", name: "Caps", image: categoryIllustration(assetPath("/lotz/cap-category.webp"), "Illustration of an olive baseball cap") },
    { id: "shoes", name: "Shoes", image: categoryIllustration(assetPath("/lotz/shoes-category.webp"), "Illustration of off-white court sneakers") },
  ],
  sections: {
    collections: { id: "collections", label: "Collections", eyebrow: "THE COLLECTIONS", title: "Find your fit." },
    shop: { id: "shop", label: "Shop", eyebrow: "THE SAMPLE CATALOG", title: "Shop the collection.", intro: "Browse sample styles and send the shop an enquiry for current prices, sizes and availability.", empty: "Ask the shop on WhatsApp about current styles, sizes and prices." },
    life: { eyebrow: "INTERNATIONAL CITY", title: "At the shop.", photos: [
      { image: lotzImages.storefront, caption: "Visit us in International City" },
      { image: featurePhoto(studioImages.blueButterfly, "center 40%"), caption: "Graphic tees from the collection" },
    ] },
    ordering: { eyebrow: "WHATSAPP ORDERING", title: "How ordering works.", steps: [
      { icon: "bag", label: "Pick your items" }, { icon: "message", label: "Send on WhatsApp" },
      { icon: "confirm", label: "We confirm stock and price" }, { icon: "truck", label: "Pickup or delivery" },
    ] },
    visit: { id: "visit", label: "Visit", eyebrow: "FIND THE SHOP", title: "Visit LOTZ.", area: "CHINA CLUSTER  /  INTERNATIONAL CITY" },
    closing: { title: "Found something you like?", text: "Ask the shop about availability, pickup or delivery." },
    footer: "Sample prepared for LOTZ Gents Wear by Auroveon",
  },
  sizes: ["S", "M", "L", "XL", "XXL"],
  ui: {
    mainNavigation: "Main", mobileNavigation: "Mobile", onGoogle: "on Google", reviews: "reviews",
    skipIntro: "Skip intro", skipContent: "Skip to content", home: "Home", openMenu: "Open menu", closeMenu: "Close menu",
    shop: "Shop the Collection", whatsapp: "Order on WhatsApp", whatsappShort: "WhatsApp",
    whatsAppAbout: "Ask about this on WhatsApp", openBag: "Open enquiry bag", bag: "Enquiry bag",
    bagDescription: "Review your items and add your details before opening WhatsApp.",
    noItems: "Your bag is empty. Add something from the collection to start an enquiry.",
    directions: "Get Directions", instagram: "Follow on Instagram", all: "All", price: "Ask for price",
    add: "Add to Enquiry", added: "Added to enquiry", chooseSize: "Choose a size to add this item.",
    quick: "Quick view", close: "Close", size: "Size", color: "Colour", quantity: "Quantity", oneSize: "One size",
    unknownColor: "Ask shop", remove: "Remove", name: "Your name", area: "Area or delivery address",
    fulfilment: "Pickup or delivery", pickup: "Pickup", delivery: "Delivery", selectMethod: "Choose an option",
    send: "Send Enquiry on WhatsApp", checkoutNote: "Payment and delivery are confirmed with you on WhatsApp.",
    contact: "Phone", location: "Address", opening: "Hours", placeholder: "Sample illustration", categoryIllustration: "Style illustration",
    messageIntro: "Hi LOTZ Gents Wear! I’d like to enquire about these items:",
    messageQuestion: "Could you confirm availability, prices and next steps? Thank you.",
  },
} as const;
