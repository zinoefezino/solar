export const PHONE_DISPLAY = "+234 904 035 5802";
export const PHONE_HREF = "tel:+2349040355802";

export function whatsappUrl(message = "Hi, I saw the solar sample website and I want a quote for my home or business.") {
  return `https://wa.me/2349040355802?text=${encodeURIComponent(message)}`;
}

/**
 * Sample figures for this concept site — believable for a Warri installer
 * and labelled as sample wherever they appear. One source of truth so the
 * hero badge, trust bar and About page always agree; a real business
 * swaps in its own numbers here.
 */
export const SAMPLE_STATS = [
  { value: "120+", label: "Installations across Delta State" },
  { value: "10-year", label: "Warranty cover" },
  { value: "Free", label: "Site survey in Warri" },
  { value: "24 hrs", label: "Support response time" },
] as const;

export const SAMPLE_STATS_NOTE =
  "Sample figures for this preview — replace with your real numbers.";
