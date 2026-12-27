export const PHONE_DISPLAY = "+234 904 035 5802";
export const PHONE_HREF = "tel:+2349040355802";

export function whatsappUrl(message = "Hi, I saw the solar sample website and I want a quote for my home or business.") {
  return `https://wa.me/2349040355802?text=${encodeURIComponent(message)}`;
}
