"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Menu01Icon,
  Cancel01Icon,
  Call02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // lock body scroll while the side panel is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-semibold text-green">
              Solstice<span className="text-amber">Power</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] text-green/70 hover:text-green transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 text-green"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                size={22}
                className="text-amber"
              />
              <span className="text-[15px] font-medium">{PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-green bg-green text-white text-[15px] font-medium px-5 py-2.5 rounded-full hover:border-green-light hover:bg-green-light transition-colors"
            >
              Get a quote
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={17}
                className="text-amber"
              />
            </Link>
          </div>

          <button
            className="lg:hidden text-green"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <HugeiconsIcon icon={Menu01Icon} size={28} />
          </button>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } bg-black/30 backdrop-blur-sm`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Side panel — glass effect, slides in from the right */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-[82%] max-w-sm lg:hidden
        bg-white/70 backdrop-blur-xl border-l border-white/40 shadow-2xl
        transition-[transform,visibility] duration-300 ease-out
        ${menuOpen ? "translate-x-0 visible" : "translate-x-full invisible pointer-events-none"}`}
      >
        <div className="flex items-center justify-between h-20 px-6 border-b border-black/5">
          <span className="text-lg font-semibold text-green">
            Solstice<span className="text-amber">Power</span>
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-green"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={26} />
          </button>
        </div>

        <nav className="flex flex-col px-6 mt-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between text-lg font-medium text-green py-4 border-b border-black/5"
            >
              {link.label}
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={18}
                className="text-green/40"
              />
            </Link>
          ))}
        </nav>

        <div className="px-6 mt-8 flex flex-col gap-4">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-green"
          >
            <HugeiconsIcon icon={Call02Icon} size={20} className="text-amber" />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 border border-green bg-green text-white text-center text-[15px] font-medium px-5 py-3.5 rounded-full"
          >
            Get a quote
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={18}
              className="text-amber"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
