/**
 * SALON IDENTITY & CONTACT
 * Edit this file to update the salon name, logo text, contact details,
 * booking link, and social profiles. Do not invent live business details.
 */
export const salon = {
  /** Display name in the navbar, hero, and footer. */
  name: "Maison Lueur",
  /** Short mark used in tight layouts. */
  mark: "ML",
  /** Optional image logo. Leave empty to use the typographic mark. */
  logoSrc: "",
  kicker: "Beauty · Wellness · Luxury",
  headlineLead: "The Art of",
  headlineEmphasis: "Beauty & Self-Care",
  tagline:
    "Discover a world of beauty, relaxation and indulgence. Your moment of luxury begins here.",

  address: "[ADD SALON ADDRESS]",
  phone: "[ADD PHONE NUMBER]",
  /** Use E.164 without spaces, e.g. +9198XXXXXXXX — leave empty until real. */
  phoneHref: "",
  email: "[ADD EMAIL ADDRESS]",
  emailHref: "",
  instagramHandle: "[ADD INSTAGRAM HANDLE]",
  instagramUrl: "",
  /** Full Google Maps share URL. Embed appears only when this is a valid maps URL. */
  mapsUrl: "",
  /**
   * Booking destination. Prefer a real scheduler URL or WhatsApp.
   * Example WhatsApp: https://wa.me/91XXXXXXXXXX
   */
  bookingUrl: "",
  /** Digits only, country code included, e.g. 91XXXXXXXXXX */
  whatsappNumber: "",
};

export function getBookingHref(): string | null {
  if (salon.bookingUrl) return salon.bookingUrl;
  if (salon.whatsappNumber) {
    return `https://wa.me/${salon.whatsappNumber.replace(/\D/g, "")}`;
  }
  return null;
}

export function getPhoneHref(): string | null {
  if (salon.phoneHref) return salon.phoneHref;
  const digits = salon.phone.replace(/\D/g, "");
  if (digits.length >= 8) return `tel:${digits}`;
  return null;
}

export function getEmailHref(): string | null {
  if (salon.emailHref) return salon.emailHref;
  if (salon.email.includes("@")) return `mailto:${salon.email}`;
  return null;
}

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "hair-spa", label: "Hair Studio" },
  { id: "facial", label: "Skin & Beauty" },
  { id: "nail-spa", label: "Nail Studio" },
  { id: "about", label: "About" },
] as const;
