import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-gradient-to-b from-[#1b1026] to-black">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] text-white">
          <div>
            <div className="flex items-end gap-2">
              <span className="font-display text-3xl tracking-[0.2em] text-primary neon-orange">
                ARCHIES
              </span>
              <span className="text-xl italic text-secondary neon-pink font-script">
                Restro
              </span>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Near IIT Roorkee, Uttarakhand, India
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm text-white/70">
            <div className="space-y-2">
              <p className="text-white/80">Quick Links</p>
              <Link href="/menu" className="block hover:text-white">
                Menu
              </Link>
              <Link href="/experiences" className="block hover:text-white">
                Cabins
              </Link>
              <Link href="/events" className="block hover:text-white">
                Events
              </Link>
            </div>
            <div className="space-y-2">
              <p className="text-white/80">Quick Links</p>
              <Link href="/student-offers" className="block hover:text-white">
                Student Offers
              </Link>
              <Link href="/book" className="block hover:text-white">
                Book Now
              </Link>
            </div>
          </div>

          <div className="space-y-3 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <span className="text-white">📞</span>
              +91 97602 45340
            </p>
            <p className="flex items-center gap-2">
              <span className="text-white">💬</span>
              +91 97602 45340 (WhatsApp)
            </p>
            <p className="flex items-center gap-2">
              <span className="text-white">🕘</span>
              Open Nightly 6 PM – 2 AM
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.5 9H16V6h-2.5c-2.07 0-3.5 1.43-3.5 3.5V12H7v3h2.5v6H13v-6h2.6l.4-3H13V9.5c0-.5.5-1 1-1Z" />
              </svg>
            </span>
          </div>
          <p>© 2026 Archies Restro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
