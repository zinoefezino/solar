// components/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import { STATS } from "@/lib/site";

const marqueeItems = [
  "Certified installers",
  "Support within 24 hrs",
  "Battery storage",
  "Warri based team",
  "Free site survey",
  "Instalment plans",
  "Zinc and tiled roofs",
];

export default function Hero() {
  return (
    <section className="relative overflow-x-clip">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="min-w-0">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-green leading-[1.1] tracking-tight">
            Power that doesn&apos;t
            <span className="text-amber"> go out</span> on you.
          </h1>

          <p className="mt-6 text-lg text-green/70 max-w-md">
            Solar and inverter systems for Warri homes and businesses, with
            packages from ₦1,850,000 and backup for lights, fans,
            fridges and AC.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-green bg-green text-white text-[15px] font-medium px-7 py-3.5 rounded-full hover:border-green-light hover:bg-green-light transition-colors"
            >
              Get a quote
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className="text-amber"
              />
            </Link>
            <Link
              href="/#packages"
              className="inline-flex items-center gap-2 bg-transparent text-green text-[15px] font-medium px-7 py-3.5 rounded-full border border-green/25 hover:border-green/50 transition-colors"
            >
              See packages & prices
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={18}
                className="text-amber-dark"
              />
            </Link>
          </div>
        </div>

        <div className="relative min-w-0">
          <div
            aria-hidden
            className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 lg:-bottom-5 lg:-right-5 inset-x-6 sm:inset-x-8 top-8 sm:top-10 rounded-3xl bg-green"
          />
          <div
            aria-hidden
            className="absolute -bottom-3 -left-1 sm:-bottom-4 sm:-left-2 h-16 sm:h-20 w-1.5 rounded-full bg-amber"
          />

          <div className="relative h-[340px] sm:h-[440px] lg:h-[560px] rounded-3xl overflow-hidden shadow-xl shadow-green/15 ring-1 ring-black/5">
            <Image
              src="https://images.pexels.com/photos/8487795/pexels-photo-8487795.jpeg?auto=compress&cs=tinysrgb&w=1400"
              alt="Solar installer in a hard hat and safety vest"
              fill
              priority
              className="object-cover image-settle"
            />
          </div>

          <div className="card-rise absolute -bottom-4 left-4 sm:left-6 z-10 rounded-2xl bg-white px-4 py-3 shadow-lg shadow-green/10 ring-1 ring-black/5">
            <div className="font-display text-xl sm:text-2xl font-semibold text-green leading-none">
              {STATS[0].value}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-green/60">
              {STATS[0].label}
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip — static, text stays still */}
      <div className="relative border-y border-green/10 bg-green/[0.03] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-6 lg:px-10">
          {marqueeItems.map((item, i) => (
            <div key={i} className="flex max-w-full items-center gap-2">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                size={16}
                className="text-amber"
              />
              <span className="text-sm font-medium text-green/70">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
