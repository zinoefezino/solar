// components/FinalCta.tsx
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, Call02Icon } from "@hugeicons/core-free-icons";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const ticks = [
  "Free site survey in Warri",
  "Instalment plans available",
  "Support within 24 hrs",
];

/**
 * Final call to action: full-bleed rooftop photo, copy held to the
 * left over a deep-green gradient so the panels stay visible on the
 * right. Text is static; only the photo settles in.
 */
export default function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-green">
      <Image
        src="https://images.pexels.com/photos/8486908/pexels-photo-8486908.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Solar installer in a hard hat and safety vest"
        fill
        sizes="100vw"
        className="object-cover object-[68%_center] image-settle"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-green/92 via-green/62 to-green/18"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-green/55 via-transparent to-green/25"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.12]">
            Your roof could be paying
            <span className="text-amber"> your light bill.</span>
          </h2>
          <p className="mt-5 text-lg text-white/80 leading-relaxed max-w-xl">
            Tell us what you want to power and we will size a system for
            your home or business, with packages from ₦1,850,000
            including installation.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-amber bg-amber text-green text-[15px] font-semibold px-7 py-3.5 rounded-full hover:border-amber-dark hover:bg-amber-dark transition-colors"
            >
              Get a quote
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} />
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 border border-white/40 bg-transparent text-white text-[15px] font-medium px-7 py-3.5 rounded-full hover:border-white/75 transition-colors"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                size={18}
                className="text-amber"
              />
              {PHONE_DISPLAY}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            {ticks.map((tick) => (
              <li
                key={tick}
                className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-white/85"
              >
                <span
                  aria-hidden
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber text-green"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                {tick}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
