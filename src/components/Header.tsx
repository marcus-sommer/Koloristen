"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/works", label: "Works" },
  { href: "/inspiration", label: "Inspiration" },
  { href: "/about", label: "About Me" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-[#E2DDD8] bg-[#F9F6F1]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.15em] text-[#1C1C1C] hover:text-[#8C8680] transition-colors duration-300 uppercase"
        >
          Koloristen
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-sans text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                pathname === href || pathname.startsWith(href + "/")
                  ? "text-[#1C1C1C] border-b border-[#1C1C1C] pb-0.5"
                  : "text-[#8C8680] hover:text-[#1C1C1C]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-1"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-px bg-[#1C1C1C] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-[#1C1C1C] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-[#1C1C1C] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-[#E2DDD8] bg-[#F9F6F1] px-6 py-4 flex flex-col gap-5">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`font-sans text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                pathname === href || pathname.startsWith(href + "/")
                  ? "text-[#1C1C1C]"
                  : "text-[#8C8680]"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
