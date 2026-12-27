import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  Home02Icon,
  Building02Icon,
  Tick02Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const packages = [
  {
    name: "1.5 kVA Home Starter",
    icon: Home01Icon,
    description:
      "For flats and small homes that need the essentials covered when NEPA goes.",
    price: "From ₦1,850,000",
    highlight: false,
    powers: "Powers: lights, fans, TV, Wi-Fi, phones and a fridge",
    includes: [
      "1.5 kVA hybrid inverter",
      "5 kWh lithium battery",
      "4 × 550W solar panels (2.2 kWp)",
      "Mounting, wiring and installation",
    ],
  },
  {
    name: "3.5 kVA Home Plus",
    icon: Home02Icon,
    description:
      "For family homes that want longer backup and one AC running with the essentials.",
    price: "From ₦3,450,000",
    highlight: true,
    powers: "Powers: lights, fans, TV, fridge, freezer, washing machine and 1 AC",
    includes: [
      "3.5 kVA hybrid inverter",
      "10 kWh lithium battery",
      "8 × 550W solar panels (4.4 kWp)",
      "Monitoring app and installation",
    ],
  },
  {
    name: "7.5 kVA Business",
    icon: Building02Icon,
    description:
      "For shops, offices and clinics that cannot afford downtime during opening hours.",
    price: "From ₦7,500,000",
    highlight: false,
    powers: "Powers: lights, fans, fridges/freezers, POS, computers, pump and 2 to 3 ACs",
    includes: [
      "7.5 kVA hybrid inverter",
      "15 kWh lithium battery",
      "14 × 550W solar panels (7.7 kWp)",
      "Priority maintenance and staff handover",
    ],
  },
];

export default function Packages() {
  return (
    <section id="packages" className="bg-white scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold text-green tracking-tight">
            Solar packages by kVA and price.
          </h2>
          <p className="mt-4 text-green/70 text-lg">
            Sample prices in naira, including panels, inverter, battery and
            installation. Your final quote depends on your load, roof and
            cable distance after a site survey.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 90} className="h-full">
            <div
              className={`card-hover relative flex h-full flex-col rounded-3xl p-7 lg:p-8 ring-1 ${
                pkg.highlight
                  ? "bg-green text-white ring-green shadow-md"
                  : "bg-white text-green ring-green/10"
              }`}
            >
              {pkg.highlight && (
                <span className="absolute -top-3 left-7 bg-amber text-green text-xs font-semibold px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  pkg.highlight ? "bg-white/10" : "bg-amber/10"
                }`}
              >
                <HugeiconsIcon
                  icon={pkg.icon}
                  size={24}
                  className={pkg.highlight ? "text-amber" : "text-amber-dark"}
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{pkg.name}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  pkg.highlight ? "text-white/75" : "text-green/70"
                }`}
              >
                {pkg.description}
              </p>
              <p
                className={`font-display mt-5 text-2xl font-semibold ${
                  pkg.highlight ? "text-amber" : "text-green"
                }`}
              >
                {pkg.price}
              </p>
              <p
                className={`mt-5 rounded-2xl px-4 py-3 text-sm font-medium ${
                  pkg.highlight
                    ? "bg-white/10 text-white"
                    : "bg-amber/10 text-green"
                }`}
              >
                {pkg.powers}
              </p>
              <ul className="mt-6 space-y-3 flex-1">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={18}
                      className={`shrink-0 mt-0.5 ${
                        pkg.highlight ? "text-amber" : "text-green-light"
                      }`}
                    />
                    <span
                      className={
                        pkg.highlight ? "text-white/85" : "text-green/80"
                      }
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 border text-[15px] font-medium px-5 py-3 rounded-full transition-colors ${
                  pkg.highlight
                    ? "border-amber bg-amber text-green hover:border-amber-dark hover:bg-amber-dark"
                    : "border-green bg-green text-white hover:border-green-light hover:bg-green-light"
                }`}
              >
                Request this package
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={18}
                  className={pkg.highlight ? undefined : "text-amber"}
                />
              </Link>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
