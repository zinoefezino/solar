import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  ShieldEnergyIcon,
  Location01Icon,
  CustomerSupportIcon,
} from "@hugeicons/core-free-icons";
import { SAMPLE_STATS, SAMPLE_STATS_NOTE } from "@/lib/site";

const icons = [Home01Icon, ShieldEnergyIcon, Location01Icon, CustomerSupportIcon];

/**
 * Simple stats strip: light background, small icon + value + label,
 * subtle dividers. No band, no grid pattern, no animation on the text.
 */
export default function TrustBar() {
  return (
    <section className="overflow-x-clip border-b border-green/10 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-0">
          {SAMPLE_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`min-w-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                i > 0 ? "lg:border-l lg:border-green/10" : ""
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/15">
                <HugeiconsIcon
                  icon={icons[i]}
                  size={20}
                  strokeWidth={1.75}
                  className="text-amber-dark"
                />
              </div>
              <div className="mt-3 font-display text-2xl font-semibold leading-none tracking-tight text-green">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm leading-relaxed text-green/65">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-green/45">{SAMPLE_STATS_NOTE}</p>
      </div>
    </section>
  );
}
