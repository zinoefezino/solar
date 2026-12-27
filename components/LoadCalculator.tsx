"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  BulbIcon,
  DropletIcon,
  Fan01Icon,
  Fuel01Icon,
  MinusSignIcon,
  PiggyBankIcon,
  PlusSignIcon,
  RefrigeratorIcon,
  SnowflakeIcon,
  Tick02Icon,
  Tv01Icon,
  WashingMachineIcon,
} from "@hugeicons/core-free-icons";
import { whatsappUrl } from "@/lib/site";

/**
 * Signature sections for this solar sample:
 *  1. "What do you want to power?" — tick appliances, get an estimated
 *     load and a recommended package, then send it all on WhatsApp.
 *  2. Generator vs solar — monthly fuel spend vs package price, with a
 *     rough, honestly-labelled payback estimate.
 *
 * All wattages, prices and assumptions are sample figures for the
 * concept site; final sizing happens after a site survey.
 */

type Appliance = {
  id: string;
  label: string;
  detail: string;
  watts: number;
  max: number;
  icon: typeof BulbIcon;
};

const APPLIANCES: Appliance[] = [
  { id: "lights", label: "LED lights", detail: "per bulb", watts: 10, max: 30, icon: BulbIcon },
  { id: "fans", label: "Fans", detail: "ceiling / standing fan", watts: 60, max: 10, icon: Fan01Icon },
  { id: "tv", label: "TV", detail: "32–55 inch LED TV", watts: 100, max: 4, icon: Tv01Icon },
  { id: "fridge", label: "Fridge / freezer", detail: "running load, per unit", watts: 150, max: 4, icon: RefrigeratorIcon },
  { id: "ac", label: "Air conditioner", detail: "1 hp inverter AC", watts: 900, max: 5, icon: SnowflakeIcon },
  { id: "pump", label: "Water pump", detail: "1 hp pumping machine", watts: 750, max: 2, icon: DropletIcon },
  { id: "washer", label: "Washing machine", detail: "per wash cycle", watts: 500, max: 2, icon: WashingMachineIcon },
];

type SolarPackage = {
  id: string;
  name: string;
  kva: number;
  batteryKwh: number;
  price: number;
  /** Highest estimated simultaneous load (W) this package is matched to. */
  maxLoadWatts: number;
};

// Keep in step with components/Packages.tsx.
const PACKAGES: SolarPackage[] = [
  { id: "starter", name: "1.5 kVA Home Starter", kva: 1.5, batteryKwh: 5, price: 1_850_000, maxLoadWatts: 1_000 },
  { id: "plus", name: "3.5 kVA Home Plus", kva: 3.5, batteryKwh: 10, price: 3_450_000, maxLoadWatts: 2_500 },
  { id: "business", name: "7.5 kVA Business", kva: 7.5, batteryKwh: 15, price: 7_500_000, maxLoadWatts: 5_500 },
];

/** Share of generator fuel spend solar is assumed to replace. */
const FUEL_OFFSET = 0.8;

function naira(amount: number) {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

function paybackLabel(years: number) {
  if (!Number.isFinite(years) || years <= 0) return "—";
  if (years < 1) return `about ${Math.max(1, Math.round(years * 12))} months`;
  return `about ${years.toFixed(1)} years`;
}

export default function LoadCalculator() {
  // Start with a typical small home ticked so the result is alive on load.
  const [quantities, setQuantities] = useState<Record<string, number>>({
    lights: 6,
    fans: 3,
    tv: 1,
    fridge: 1,
    ac: 0,
    pump: 0,
    washer: 0,
  });
  const [monthlyFuel, setMonthlyFuel] = useState(120_000);
  // null = follow the calculator's recommendation.
  const [chosenPackageId, setChosenPackageId] = useState<string | null>(null);

  const totalWatts = useMemo(
    () =>
      APPLIANCES.reduce(
        (sum, appliance) => sum + (quantities[appliance.id] ?? 0) * appliance.watts,
        0,
      ),
    [quantities],
  );

  const recommended =
    PACKAGES.find((pkg) => totalWatts <= pkg.maxLoadWatts) ?? PACKAGES[PACKAGES.length - 1];
  const overLargest = totalWatts > PACKAGES[PACKAGES.length - 1].maxLoadWatts;
  const savingsPackage =
    PACKAGES.find((pkg) => pkg.id === chosenPackageId) ?? recommended;

  // Rough backup if everything ticked ran at once, battery at 80% usable.
  const backupHours =
    totalWatts > 0 ? (recommended.batteryKwh * 1000 * 0.8) / totalWatts : 0;
  const backupLabel =
    totalWatts === 0
      ? "—"
      : backupHours >= 12
        ? "12+ hours"
        : `about ${backupHours.toFixed(1)} hours`;

  const yearlyFuel = monthlyFuel * 12;
  const yearlySaving = yearlyFuel * FUEL_OFFSET;
  const paybackYears = yearlySaving > 0 ? savingsPackage.price / yearlySaving : 0;

  function setQuantity(id: string, next: number, max: number) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.min(max, Math.max(0, next)),
    }));
  }

  const selectedLines = APPLIANCES.filter((a) => (quantities[a.id] ?? 0) > 0).map(
    (a) => `- ${a.label} × ${quantities[a.id]} (${a.watts}W each)`,
  );

  const quoteMessage = [
    "Hi, I saw the solar sample website. I used the load calculator and I want a quote.",
    "",
    "What I want to power:",
    ...(selectedLines.length ? selectedLines : ["- Not sure yet"]),
    "",
    `Estimated load: ${totalWatts.toLocaleString("en-NG")}W`,
    `Recommended package: ${recommended.name} (${recommended.batteryKwh} kWh battery, from ${naira(recommended.price)})`,
    overLargest
      ? "Note: my load looks bigger than the largest package, so I may need a custom system."
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const savingsMessage = [
    "Hi, I saw the solar sample website. I want to compare solar with my generator.",
    `I spend about ${naira(monthlyFuel)} a month on fuel (${naira(yearlyFuel)} a year).`,
    `I am looking at the ${savingsPackage.name} package (from ${naira(savingsPackage.price)}).`,
    "Please send me a quote.",
  ].join("\n");

  return (
    <>
      {/* ── 1. Load calculator ─────────────────────────────────────── */}
      <section id="calculator" className="overflow-x-clip bg-cream scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="text-sm font-medium text-amber-dark">
              Load calculator
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-green tracking-tight">
              What do you want to power?
            </h2>
            <p className="mt-4 text-green/70 text-lg">
              Tick what you run at home in Warri and we will estimate your
              load and the package size that fits. No guesswork, no
              overselling.
            </p>
          </div>

          <div className="mt-12 grid min-w-0 lg:grid-cols-[minmax(0,1fr)_380px] gap-6 items-start">
            <ul className="grid min-w-0 sm:grid-cols-2 gap-4">
              {APPLIANCES.map((appliance) => {
                const qty = quantities[appliance.id] ?? 0;
                const active = qty > 0;
                return (
                  <li
                    key={appliance.id}
                    className={`card-hover rounded-3xl bg-white p-5 ring-1 ${
                      active ? "ring-amber shadow-md" : "ring-green/10"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${
                            active ? "bg-amber text-green" : "bg-amber/10 text-amber-dark"
                          }`}
                        >
                          <HugeiconsIcon icon={appliance.icon} size={22} />
                        </span>
                        <div>
                          <p className="font-semibold text-green leading-tight">
                            {appliance.label}
                          </p>
                          <p className="text-xs text-green/60 mt-0.5">
                            {appliance.detail} · ~{appliance.watts}W
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-label={`${active ? "Remove" : "Add"} ${appliance.label}`}
                        onClick={() =>
                          setQuantity(appliance.id, active ? 0 : 1, appliance.max)
                        }
                        className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center ring-1 transition-colors ${
                          active
                            ? "bg-green text-white ring-green"
                            : "bg-white text-transparent ring-green/25 hover:ring-green/50"
                        }`}
                      >
                        <HugeiconsIcon icon={Tick02Icon} size={16} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`One less ${appliance.label}`}
                          disabled={qty === 0}
                          onClick={() => setQuantity(appliance.id, qty - 1, appliance.max)}
                          className="w-9 h-9 rounded-full ring-1 ring-green/15 flex items-center justify-center text-green disabled:opacity-30 hover:bg-cream transition-colors"
                        >
                          <HugeiconsIcon icon={MinusSignIcon} size={16} />
                        </button>
                        <span
                          aria-live="polite"
                          className="w-10 text-center font-semibold text-green"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`One more ${appliance.label}`}
                          disabled={qty >= appliance.max}
                          onClick={() => setQuantity(appliance.id, qty + 1, appliance.max)}
                          className="w-9 h-9 rounded-full ring-1 ring-green/15 flex items-center justify-center text-green disabled:opacity-30 hover:bg-cream transition-colors"
                        >
                          <HugeiconsIcon icon={PlusSignIcon} size={16} />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-green/70">
                        {active ? `${(qty * appliance.watts).toLocaleString("en-NG")}W` : "—"}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Result */}
            <div className="min-w-0 max-w-full rounded-3xl bg-green text-white p-6 sm:p-7 lg:p-8 lg:sticky lg:top-28">
              <p className="text-sm font-medium text-amber">Your estimated load</p>
              <p className="font-display mt-2 text-4xl font-semibold tracking-tight">
                {totalWatts.toLocaleString("en-NG")}W
              </p>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                If everything ticked ran at the same time. In real life you
                will rarely run it all at once, which is why final sizing
                happens after a free site survey.
              </p>

              <div className="mt-6 rounded-2xl bg-white/10 p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-amber">
                  Recommended package
                </p>
                <p className="mt-1.5 text-xl font-semibold">{recommended.name}</p>
                <p className="mt-1 text-sm text-white/75">
                  {recommended.batteryKwh} kWh battery · from{" "}
                  {naira(recommended.price)}
                </p>
                <p className="mt-3 text-sm text-white/75">
                  Rough backup at this load:{" "}
                  <span className="font-semibold text-white">{backupLabel}</span>{" "}
                  on battery alone, before sun or NEPA recharges it.
                </p>
                {overLargest && (
                  <p className="mt-3 text-sm text-amber">
                    Your load is bigger than our largest sample package, so
                    you may need a custom system. Send it anyway and we will
                    size it properly.
                  </p>
                )}
              </div>

              <a
                href={whatsappUrl(quoteMessage)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full max-w-full items-center justify-center gap-2 text-center bg-amber text-green text-sm sm:text-[15px] font-semibold px-4 sm:px-5 py-3.5 rounded-full hover:bg-amber-dark transition-colors"
              >
                <span className="sm:hidden">Get my quote</span>
                <span className="hidden sm:inline">
                  Send this load for a WhatsApp quote
                </span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="shrink-0" />
              </a>
              <p className="mt-4 text-xs text-white/55 leading-relaxed">
                Sample estimate. Wattages are typical running loads; fridges,
                pumps and ACs draw extra for a second when they start, so we
                leave headroom in every recommendation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Generator vs solar savings ──────────────────────────── */}
      <section id="savings" className="overflow-x-clip bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="text-sm font-medium text-amber-dark">
              Generator vs solar
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-green tracking-tight">
              What your generator really costs you.
            </h2>
            <p className="mt-4 text-green/70 text-lg">
              Slide to what you spend on fuel each month. Then compare it
              with paying once for solar.
            </p>
          </div>

          <div className="mt-12 grid min-w-0 lg:grid-cols-2 gap-6 items-start">
            <div className="min-w-0 max-w-full rounded-3xl bg-cream p-6 sm:p-7 lg:p-8 ring-1 ring-green/10">
              <label
                htmlFor="monthly-fuel"
                className="flex items-center gap-2 text-sm font-medium text-green"
              >
                <HugeiconsIcon icon={Fuel01Icon} size={18} className="text-amber-dark" />
                Monthly fuel spend
              </label>
              <p className="font-display mt-3 text-4xl font-semibold text-green tracking-tight">
                {naira(monthlyFuel)}
                <span className="text-base font-medium text-green/60"> / month</span>
              </p>
              <input
                id="monthly-fuel"
                type="range"
                min={20000}
                max={500000}
                step={10000}
                value={monthlyFuel}
                onChange={(event) => setMonthlyFuel(Number(event.target.value))}
                className="mt-6 w-full accent-amber"
              />
              <div className="mt-2 flex justify-between text-xs text-green/55">
                <span>{naira(20000)}</span>
                <span>{naira(500000)}+</span>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="monthly-fuel-input"
                  className="text-sm font-medium text-green"
                >
                  Or type your exact amount (₦)
                </label>
                <input
                  id="monthly-fuel-input"
                  type="number"
                  min={0}
                  step={5000}
                  value={monthlyFuel}
                  onChange={(event) =>
                    setMonthlyFuel(Math.max(0, Number(event.target.value) || 0))
                  }
                  className="mt-1.5 w-full rounded-xl border border-green/15 bg-white px-4 py-3 text-green focus:outline-none focus:border-green/40"
                />
              </div>

              <p className="mt-6 text-sm font-medium text-green">
                Compare with this package
                {chosenPackageId === null && (
                  <span className="text-green/60 font-normal">
                    {" "}
                    (your calculator recommendation)
                  </span>
                )}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PACKAGES.map((pkg) => {
                  const selected = pkg.id === savingsPackage.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setChosenPackageId(pkg.id)}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium ring-1 transition-colors ${
                        selected
                          ? "bg-green text-white ring-green"
                          : "bg-white text-green ring-green/20 hover:ring-green/50"
                      }`}
                    >
                      {pkg.kva} kVA · {naira(pkg.price)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 max-w-full rounded-3xl bg-green text-white p-6 sm:p-7 lg:p-8">
              <p className="flex items-center gap-2 text-sm font-medium text-amber">
                <HugeiconsIcon icon={PiggyBankIcon} size={18} />
                The honest maths
              </p>

              <dl className="mt-6 space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                  <dt className="text-sm text-white/70">Fuel in one year</dt>
                  <dd className="min-w-0 break-words text-right text-xl font-semibold sm:text-2xl">{naira(yearlyFuel)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                  <dt className="text-sm text-white/70">
                    Fuel in five years, if prices stay put
                  </dt>
                  <dd className="min-w-0 break-words text-right text-xl font-semibold sm:text-2xl">{naira(yearlyFuel * 5)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5">
                  <dt className="text-sm text-white/70">
                    {savingsPackage.name}, paid once
                  </dt>
                  <dd className="min-w-0 break-words text-right text-xl font-semibold text-amber sm:text-2xl">
                    {naira(savingsPackage.price)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-white/70">
                    Rough payback from fuel savings
                  </dt>
                  <dd className="min-w-0 break-words text-right text-xl font-semibold sm:text-2xl">{paybackLabel(paybackYears)}</dd>
                </div>
              </dl>

              <a
                href={whatsappUrl(savingsMessage)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex w-full max-w-full items-center justify-center gap-2 text-center bg-amber text-green text-sm sm:text-[15px] font-semibold px-4 sm:px-5 py-3.5 rounded-full hover:bg-amber-dark transition-colors"
              >
                <span className="sm:hidden">Chat on WhatsApp</span>
                <span className="hidden sm:inline">
                  Talk through my numbers on WhatsApp
                </span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="shrink-0" />
              </a>
              <p className="mt-4 text-xs text-white/55 leading-relaxed">
                Sample estimate, not a promise. It assumes solar replaces
                about 80% of that fuel spend and ignores generator repairs,
                oil, noise and fuel price rises, which usually make solar
                look better, not worse. Your real figure depends on your
                load, roof and how many hours NEPA gives you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
