// components/Footer.tsx
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/site";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  Products: [
    { label: "Solar Panels", href: "/products/panels" },
    { label: "Inverters", href: "/products/inverters" },
    { label: "Batteries", href: "/products/batteries" },
  ],
  Support: [
    { label: "FAQ", href: "/#faq" },
    { label: "Installation", href: "/services/installation" },
    { label: "Maintenance", href: "/services/maintenance" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-green/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="text-xl font-semibold text-green">
              Solstice<span className="text-amber">Power</span>
            </span>
            <p className="mt-3 text-sm text-green/60 max-w-xs">
              Solar and inverter systems in Warri, Delta State, designed for
              reliable everyday power.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <a href={PHONE_HREF} className="font-medium text-green hover:text-green-light">
                {PHONE_DISPLAY}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-amber-dark hover:underline"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-green">{heading}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-green/60 hover:text-green transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-green/10 flex flex-col sm:flex-row justify-between gap-4">
          <span className="text-sm text-green/50">
            © {new Date().getFullYear()} SolsticePower. All rights reserved.
          </span>
          <span className="text-sm text-green/50">
            Sample website. Prices and projects shown are examples.
          </span>
        </div>
      </div>
    </footer>
  );
}
