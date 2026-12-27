import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { whatsappUrl } from "@/lib/site";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <main>
      <Header />
      {children}
      <Footer />
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-green shadow-xl shadow-black/20 lg:hidden"
        aria-label="Chat on WhatsApp about a solar quote"
      >
        WhatsApp quote
      </a>
    </main>
  );
}