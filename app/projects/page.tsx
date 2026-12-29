import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import Reveal from "@/components/Reveal";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";

export const metadata: Metadata = {
  title: "Projects | SolsticePower",
  description:
    "Browse SolsticePower solar and inverter installations across Lagos, Abuja, Port Harcourt, and more of Nigeria.",
};

const projects = [
  {
    title: "Lekki Family Home",
    location: "Lagos, Nigeria",
    type: "Residential",
    image: "https://images.pexels.com/photos/34526423/pexels-photo-34526423.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    title: "Warri Retail Complex",
    location: "Delta, Nigeria",
    type: "Commercial",
    image: "/solar.jpg",
  },
  {
    title: "Port Harcourt Clinic",
    location: "Rivers, Nigeria",
    type: "Healthcare",
    image: "https://images.pexels.com/photos/8487795/pexels-photo-8487795.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    title: "Abuja Estate",
    location: "FCT, Nigeria",
    type: "Residential",
    image: "/battery.jpg",
  },
  {
    title: "Benin Office Park",
    location: "Edo, Nigeria",
    type: "Commercial",
    image: "/hero.jpg",
  },
  {
    title: "Ikeja Duplex",
    location: "Lagos, Nigeria",
    type: "Residential",
    image: "https://images.pexels.com/photos/8487795/pexels-photo-8487795.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    title: "Enugu Guest House",
    location: "Enugu, Nigeria",
    type: "Hospitality",
    image: "/solar.jpg",
  },
  {
    title: "Ibadan Warehouse",
    location: "Oyo, Nigeria",
    type: "Industrial",
    image: "/solar.jpg",
  },
  {
    title: "Asaba Townhouse",
    location: "Delta, Nigeria",
    type: "Residential",
    image: "/battery.jpg",
  },
  {
    title: "Calabar School Block",
    location: "Cross River, Nigeria",
    type: "Education",
    image: "https://images.pexels.com/photos/34526423/pexels-photo-34526423.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    title: "Kaduna Workshop",
    location: "Kaduna, Nigeria",
    type: "Industrial",
    image: "/hero.jpg",
  },
  {
    title: "Victoria Island Suite",
    location: "Lagos, Nigeria",
    type: "Residential",
    image: "https://images.pexels.com/photos/8487795/pexels-photo-8487795.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
];

export default function ProjectsPage() {
  return (
    <SiteShell>
      <section className="bg-green">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 lg:py-20">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight max-w-3xl">
            Solar installations across Nigeria.
          </h1>
          <p className="mt-4 text-white/70 text-lg max-w-2xl">
            Homes, clinics, shops and offices powered by the systems we
            design and commission.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 3) * 80} className="h-full">
              <article className="card-hover group h-full rounded-3xl overflow-hidden ring-1 ring-green/10 bg-cream/30">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 text-green text-xs font-semibold px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-green">
                    {project.title}
                  </h2>
                  <div className="mt-2 flex items-center gap-1.5">
                    <HugeiconsIcon
                      icon={Location01Icon}
                      size={16}
                      className="text-amber-dark"
                    />
                    <span className="text-sm text-green/65">
                      {project.location}
                    </span>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-cream p-8 lg:p-10 text-center">
            <h2 className="text-2xl font-semibold text-green tracking-tight">
              Want results like these on your roof?
            </h2>
            <p className="mt-3 text-green/70 max-w-xl mx-auto">
              Tell us about your site. We will recommend a package and timeline
              with no obligation.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border border-green bg-green text-white text-[15px] font-medium px-6 py-3.5 rounded-full hover:border-green-light hover:bg-green-light transition-colors"
            >
              Get a Free Quote
              <HugeiconsIcon icon={ArrowRight02Icon} size={18} className="text-amber" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
