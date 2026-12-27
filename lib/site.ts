export const PHONE_DISPLAY = "+234 904 035 5802";
export const PHONE_HREF = "tel:+2349040355802";

export function whatsappUrl(message = "Hi, I saw your website and I want a quote for my home or business.") {
  return `https://wa.me/2349040355802?text=${encodeURIComponent(message)}`;
}

/**
 * Headline figures for the business. One source of truth so the hero
 * badge and About page always agree.
 */
export const STATS = [
  { value: "120+", label: "Installations across Delta State" },
  { value: "Free", label: "Site survey in Warri" },
  { value: "24 hrs", label: "Support response time" },
] as const;
