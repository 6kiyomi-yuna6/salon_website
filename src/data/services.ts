/**
 * SERVICE MENU & PRICES
 * Central source for all public treatments. Edit arrays only — components read from here.
 */
export type Service = {
  name: string;
  price: string;
  description?: string;
  duration?: string;
  details?: string;
};

export const hairSpaIntro = {
  number: "01",
  kicker: "Hair Studio",
  categorySubtitle: "Cut • Style • Treat • Transform",
  headline: "Give Your Hair",
  headlineLine2: "The Love It Deserves.",
  supporting:
    "An indulgent hair care ritual designed to nourish, rejuvenate and restore your hair.",
  cta: "Discover Hair Studio",
} as const;

export const facialIntro = {
  number: "02",
  kicker: "Skin & Beauty",
  categorySubtitle: "Threading • Facials • Skin Care",
  headline: "Let Your Skin",
  headlineLine2: "Experience The Glow.",
  supporting:
    "Indulge in rejuvenating facial rituals that bring out your skin's natural radiance.",
  cta: "Explore Skin & Beauty",
} as const;

export const nailSpaIntro = {
  number: "03",
  kicker: "Nail Studio",
  categorySubtitle: "Nail Extensions • Nail Art • Manicure",
  headline: "Every Detail",
  headlineLine2: "Deserves To Shine.",
  supporting:
    "From timeless elegance to expressive colour, discover the art of beautifully cared-for nails.",
  cta: "Explore Nail Studio",
} as const;

export const hairStudio: Service[] = [
  { name: "Haircut & Styling", price: "₹499 onwards" },
  { name: "Hair Wash & Blow Dry", price: "₹399 onwards" },
  { name: "Hair Spa", price: "₹999 onwards" },
  { name: "Keratin Treatment", price: "₹3,999 onwards" },
  { name: "Hair Smoothening", price: "₹4,499 onwards" },
  { name: "Hair Colour / Global Colour", price: "₹2,499 onwards" },
  { name: "Root Touch-Up", price: "₹999 onwards" },
  { name: "Hair Highlights", price: "₹1,999 onwards" },
];

export const skinAndBeauty: Service[] = [
  { name: "Eyebrow Threading", price: "₹50" },
  { name: "Upper Lip Threading", price: "₹30" },
  { name: "Full Face Threading", price: "₹150" },
  { name: "Fruit Facial", price: "₹699" },
  { name: "Gold Facial", price: "₹999" },
  { name: "HydraFacial", price: "₹1,999 onwards" },
  { name: "Deep Clean-Up", price: "₹499" },
  { name: "Full Face Waxing", price: "₹299" },
];

export const nailStudio: Service[] = [
  { name: "Classic Manicure", price: "₹399" },
  { name: "Gel Polish", price: "₹599" },
  { name: "Gel Nail Extensions", price: "₹1,499 onwards" },
  { name: "French Tip Nails", price: "₹999 onwards" },
  { name: "Cat-Eye Nails", price: "₹899 onwards" },
  { name: "Chrome / Glazed Nails", price: "₹999 onwards" },
  { name: "Custom Nail Art", price: "₹100 per nail onwards" },
  { name: "Nail Extension Removal", price: "₹299" },
];

export const videos = {
  hero: "/videos/hero.mp4",
  hairSpa: "/videos/hair-spa.mp4",
  nailSpa: "/videos/nail-spa.mp4",
  facialSpa: "/videos/facial-spa.mp4",
} as const;
