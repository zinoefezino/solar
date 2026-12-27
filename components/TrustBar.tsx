import { SAMPLE_STATS_NOTE } from "@/lib/site";

const checklist = [
  "120+ installations across Delta State",
  "Free site survey in Warri",
  "24hrs support response",
];

/**
 * Checklist strip: amber tick in a circle beside each item.
 * One row on desktop, stacked on mobile. No animation on the text.
 */
export default function TrustBar() {
  return (
    <section className="overflow-x-clip border-b border-green/10 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
        <ul className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          {checklist.map((item) => (
            <li key={item} className="flex min-w-0 items-center gap-3.5">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-green"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-green sm:text-lg">
                {item}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-green/45">{SAMPLE_STATS_NOTE}</p>
      </div>
    </section>
  );
}
