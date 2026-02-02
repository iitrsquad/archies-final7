'use client';

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "Menu", href: "/menu" },
  { label: "Cabins", href: "/experiences" },
  { label: "Events", href: "/events" },
  { label: "For Students", href: "/student-offers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/60 backdrop-blur-md border-b border-white/10">
      <nav className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6">
        <Link href="/" className="flex items-end gap-2">
          <span className="font-display text-3xl tracking-[0.2em] text-primary neon-orange">
            ARCHIES
          </span>
          <span className="text-xl italic text-secondary neon-pink font-script">
            Restro
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-[0.12em] text-[rgba(237,231,255,0.7)]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative transition hover:text-white after:content-[''] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-secondary after:transition after:duration-300 ${
                item.active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link href="/book" className="relative rounded-full p-[1px] bg-gradient-to-r from-primary to-secondary">
            <span className="flex items-center gap-2 rounded-full bg-black/40 px-5 py-2 text-white transition hover:shadow-[0_0_18px_rgba(255,101,178,0.6)]">
              Book Now
              <span className="text-sm">›</span>
            </span>
          </Link>
        </div>

        <button
          className="lg:hidden text-white/80"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-black/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-4 text-[12px] uppercase tracking-[0.12em] text-[rgba(237,231,255,0.7)]">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="rounded-full bg-gradient-to-r from-primary to-secondary p-[1px]">
              <span className="block rounded-full bg-black/40 px-5 py-2 text-center text-white">
                Book Now
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
