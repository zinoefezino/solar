/**
 * Slim sample bar above the header (not sticky — it scrolls away,
 * the header sticks). One line even at 360px.
 */
export default function SampleBar() {
  return (
    <a
      href="https://www.zeewebstudio.com/samples"
      className="block bg-green px-4 py-2 text-center text-[13px] leading-5 whitespace-nowrap text-white/90 transition-colors hover:text-white sm:text-sm"
    >
      Sample website by{" "}
      <span className="font-semibold text-amber">Zee Web Studio</span>
    </a>
  );
}
