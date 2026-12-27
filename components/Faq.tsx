// components/FAQ.tsx
"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Remove01Icon,
  CustomerSupportIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    question: "Will solar work during rainy season?",
    answer:
      "Yes. Panels still generate on cloudy days, just less than in full sun. We size the battery for your night load and can add panels if your roof has space, so rainy season days do not leave you stranded.",
  },
  {
    question: "Can you install on a zinc roof?",
    answer:
      "Yes. We install on zinc, aluminium, tiled and flat concrete roofs. During the survey we check the roof sheets, rafters and shading, then use the right rails and sealed fixings so the roof does not leak.",
  },
  {
    question: "Can it power my AC, freezer and pumping machine?",
    answer:
      "It depends on the size. A 3.5 kVA package can run one AC with lights, fans, TV and fridge. Freezers and pumping machines have starting surges, so tell us the exact appliances and we will size the inverter and battery properly.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Most home systems are installed within 1 to 3 days once materials are on site, depending on system size, roof type and cable distance. Bigger business systems can take longer.",
  },
  {
    question: "What happens when NEPA takes light?",
    answer:
      "The inverter switches to battery automatically, usually so fast that lights and TV stay on. When grid power returns, the system charges from solar and grid based on the settings we agree with you.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "Yes, instalment plans are available on sample packages after a deposit and site survey. Message us on WhatsApp with the package you want and we will explain the current deposit, monthly amount and total before you commit.",
  },
  {
    question: "How long do the batteries last?",
    answer:
      "The lithium batteries in these sample packages are built for years of daily charging and discharging, with warranty support explained in your quote. Battery life depends on how deeply you discharge it every night.",
  },
  {
    question: "Can I monitor my system from my phone?",
    answer:
      "Yes. Hybrid systems can show solar generation, battery level and what your home is consuming, so you can see when to switch heavy loads on or off.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left panel */}
          <div className="lg:col-span-2">
            <span className="text-sm font-medium text-amber-dark">FAQ</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-green tracking-tight">
              Solar questions Nigerian homes ask.
            </h2>
            <p className="mt-4 text-green/70 leading-relaxed max-w-sm">
              Can&apos;t find what you&apos;re looking for? Our team is happy to
              walk you through system sizing, pricing, or installation
              timelines.
            </p>

            <Reveal className="mt-8">
            <div className="card-hover rounded-2xl bg-cream p-6 flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-amber/15 flex items-center justify-center shrink-0">
                <HugeiconsIcon
                  icon={CustomerSupportIcon}
                  size={22}
                  className="text-amber-dark"
                />
              </div>
              <div>
                <div className="font-semibold text-green">
                  Still have questions?
                </div>
                <Link
                  href="/#contact"
                  className="mt-1 inline-block text-sm font-medium text-amber-dark hover:underline"
                >
                  Ask for a quote →
                </Link>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Right accordion */}
          <div className="lg:col-span-3 divide-y divide-green/10">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.question}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-medium text-green">
                      {faq.question}
                    </span>
                    <HugeiconsIcon
                      icon={isOpen ? Remove01Icon : Add01Icon}
                      size={22}
                      className="text-amber-dark shrink-0"
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 text-green/70 leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
