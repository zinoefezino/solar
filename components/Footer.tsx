// components/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import CurrentYear from "./CurrentYear";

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

/**
 * Plain footer for links, contact and copyright, closing with one
 * photo strip at the very bottom: the huge Solstice Power name over a
 * solar image with a readable deep-green overlay on that strip only.
 */
export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="text-xl font-semibold text-green">
              Solstice<span className="text-amber">Power</span>
            </span>
            <p className="mt-3 text-sm text-green/60 max-w-xs leading-relaxed">
              Solar and inverter systems in Warri, Delta State, designed
              for reliable everyday power.
            </p>
            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 font-medium text-green hover:text-green-light transition-colors"
              >
                <HugeiconsIcon
                  icon={Call02Icon}
                  size={17}
                  className="text-amber-dark"
                />
                {PHONE_DISPLAY}
              </a>
              <span className="inline-flex items-center gap-2 text-green/60">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={17}
                  className="text-amber-dark"
                />
                Warri, Delta State, Nigeria
              </span>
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

        <div className="mt-14 pt-8 pb-10 border-t border-green/10 flex flex-col sm:flex-row justify-between gap-3">
          <div>
            <span className="text-sm text-green/50">
              © <CurrentYear /> SolsticePower. All rights
              reserved.
            </span>
            <p className="mt-2 text-sm text-green/50">
              Sample website by Zee Web Studio. Details shown are examples.
            </p>
          </div>
          <a
            href="https://www.zeewebstudio.com/"
            className="text-sm text-green/50 hover:text-green transition-colors"
          >
            Website by Zee Web Studio
          </a>
        </div>
      </div>

      {/* Bottom strip: photo behind the big name only. */}
      <div className="relative isolate overflow-hidden bg-green">
        <Image
          src="/hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_38%]"
        />
        <div aria-hidden className="absolute inset-0 bg-green/72" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-green/55 via-transparent to-green/85"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-10 lg:py-14">
          <p
            aria-hidden
            className="font-display text-center font-semibold leading-[0.95] tracking-tight whitespace-nowrap text-white text-[clamp(2rem,10.5vw,9.25rem)]"
          >
            Solstice <span className="text-amber">Power</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
