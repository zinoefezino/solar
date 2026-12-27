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
    <section className="bg-green">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {SAMPLE_STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber/15">
                  <HugeiconsIcon
                    icon={icons[i]}
                    size={22}
                    className="text-amber"
                  />
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-amber">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-white/65">{stat.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center lg:text-left text-xs text-white/40">
          {SAMPLE_STATS_NOTE}
        </p>
      </div>
    </section>
  );
}
