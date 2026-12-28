// components/Testimonial.tsx
"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    role: "Homeowner",
    location: "Lekki, Lagos",
    quote:
      "Fuel runs used to eat into our week. Since the install, the generator barely comes on, and our NEPA bill dropped enough that we noticed the first month.",
  },
  {
    name: "Emeka Tobi",
    role: "Shop owner",
    location: "Warri, Delta",
    quote:
      "Outages used to empty my shop. The battery takes over before customers even look up.",
  },
  {
    name: "Funmi Adeyemi",
    role: "Clinic admin",
    location: "Port Harcourt, Rivers",
    quote:
      "They sized the system for our clinic load and had us running in days, not weeks.",
  },
];

const ROTATE_MS = 5500;

function Avatar({ name }: { name: string }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber text-sm font-semibold text-green">
      {name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      setActive((i) => (i + 1) % testimonials.length);
      setCycle((c) => c + 1);
    }, ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, cycle]);

  const current = testimonials[active];

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-green sm:text-4xl">
            What customers say after switching from generator.
          </h2>
        </div>

        <Reveal className="mt-14">
          <div
            className="overflow-hidden rounded-3xl bg-green"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div className="grid lg:grid-cols-[1fr_320px]">
              <div className="flex min-h-[340px] flex-col justify-between p-8 sm:p-12">
                <div key={`${active}-${cycle}`} className="testimonial-in">
                  <div className="flex items-center justify-between">
                    <HugeiconsIcon icon={QuoteUpIcon} size={36} className="text-amber" />
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HugeiconsIcon key={i} icon={StarIcon} size={15} className="text-amber" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-8 max-w-2xl text-2xl font-medium leading-snug text-white sm:text-[28px]">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <div className="mt-10 flex items-center gap-4">
                    <Avatar name={current.name} />
                    <div>
                      <div className="font-semibold text-white">{current.name}</div>
                      <div className="text-sm text-white/60">
                        {current.role} · {current.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-row border-t border-white/10 lg:flex-col lg:border-l lg:border-t-0">
                {testimonials.map((t, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={isActive}
                      className={`relative flex-1 px-4 py-5 text-left transition-colors sm:px-6 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:px-8 ${
                        isActive ? "bg-white/10" : "hover:bg-white/5"
                      }`}
                    >
                      <span className={`block truncate text-sm font-semibold lg:text-base ${isActive ? "text-white" : "text-white/55"}`}>
                        <span className="sm:hidden">{t.name.split(" ")[0]}</span>
                        <span className="hidden sm:inline">{t.name}</span>
                      </span>
                      <span className="mt-1 hidden text-sm text-white/50 sm:block">{t.location}</span>
                      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                        {isActive && (
                          <span
                            key={`${active}-${cycle}`}
                            className={`testimonial-progress block h-full bg-amber ${paused ? "testimonial-progress-paused" : ""}`}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
