// components/Testimonial.tsx
"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    image: "https://images.pexels.com/photos/19769604/pexels-photo-19769604.jpeg?auto=compress&cs=tinysrgb&w=200",
    role: "Homeowner",
    location: "Lekki, Lagos",
    quote:
      "Fuel runs used to eat into our week. Since the install, the generator barely comes on, and our NEPA bill dropped enough that we noticed the first month.",
  },
  {
    name: "Emeka Tobi",
    image: "https://images.pexels.com/photos/30386124/pexels-photo-30386124.jpeg?auto=compress&cs=tinysrgb&w=200",
    role: "Shop owner",
    location: "Warri, Delta",
    quote:
      "Outages used to empty my shop. The battery takes over before customers even look up.",
  },
  {
    name: "Funmi Adeyemi",
    image: "https://images.pexels.com/photos/37357477/pexels-photo-37357477.jpeg?auto=compress&cs=tinysrgb&w=200",
    role: "Clinic admin",
    location: "Port Harcourt, Rivers",
    quote:
      "They sized the system for our clinic load and had us running in days, not weeks.",
  },
];

const ROTATE_MS = 5500;

function Avatar({ name, image }: { name: string; image: string }) {
  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-amber">
      <Image src={image} alt={name} fill sizes="48px" className="object-cover" />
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
                    <Avatar name={current.name} image={current.image} />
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
        <p className="mt-6 text-sm leading-6 text-green/60">
          Sample testimonials, replaced with your own when this website is
          built for you.
        </p>
      </div>
    </section>
  );
}
