import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Products from "@/components/Products";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import Projects from "@/components/Projects";
import LoadCalculator from "@/components/LoadCalculator";
import Packages from "@/components/Packages";
import Testimonials from "@/components/Testimonial";
import FAQ from "@/components/Faq";
import Contact from "@/components/Contact";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <TrustBar />
      <Products />
      <Benefits />
      <HowItWorks />
      <Projects />
      <LoadCalculator />
      <Packages />
      <Testimonials />
      <FAQ />
      <Contact />
      <FinalCta />
    </SiteShell>
  );
}
