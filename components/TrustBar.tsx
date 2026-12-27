import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  ShieldEnergyIcon,
  Location01Icon,
  CustomerSupportIcon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { SAMPLE_STATS, SAMPLE_STATS_NOTE } from "@/lib/site";

const icons = [Home01Icon, ShieldEnergyIcon, Location01Icon, CustomerSupportIcon];

export default function TrustBar() {
  return (
    <section
      className="relative overflow-hidden bg-green"
      style={{
        backgroundImage:
          "linear-gradient(rgba(245,166,35,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.07) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
        <Reveal>
          <div className="grid grid-cols-2 border border-amber/25 lg:grid-cols-4">
            {SAMPLE_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="relative border-amber/25 p-6 odd:border-r sm:p-8 lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
              >
                <span className="absolute right-4 top-4 font-display text-xs font-medium tracking-widest text-amber/50">
                  0{i + 1}
                </span>
                <div className="flex h-12 w-12 items-center justify-center bg-amber">
                  <HugeiconsIcon
                    icon={icons[i]}
                    size={24}
                    strokeWidth={1.75}
                    className="text-green"
                  />
                </div>
                <div className="mt-6 font-display text-4xl font-bold leading-none tracking-tight text-amber sm:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-3 max-w-[12rem] text-sm leading-relaxed text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <p className="mt-5 text-xs text-white/40">{SAMPLE_STATS_NOTE}</p>
      </div>
    </section>
  );
}
