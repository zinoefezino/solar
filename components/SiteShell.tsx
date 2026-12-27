import type { ReactNode } from "react";
import Header from "@/components/Header";
import SampleBar from "@/components/SampleBar";
import Footer from "@/components/Footer";
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { whatsappUrl } from "@/lib/site";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main className="overflow-x-clip">
      <SampleBar />
      <Header />
      {children}
      <Footer />
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/20 transition-transform hover:scale-105"
        aria-label="Chat on WhatsApp about a solar quote"
        title="Chat on WhatsApp"
      >
        <HugeiconsIcon icon={WhatsappIcon} size={28} />
      </a>
    </main>
  );
}