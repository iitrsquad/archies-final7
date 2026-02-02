'use client';

import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  { label: "Private Cabins", sub: "for Couples", icon: "💗" },
  { label: "Student-Friendly", sub: "Drinks", icon: "🍻" },
  { label: "Vibes & Music", icon: "🎵" },
  { label: "Smoking Lounge Zone", icon: "🚬" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center overflow-hidden before:content-[''] before:absolute before:inset-0 before:z-[1] before:bg-[radial-gradient(45%_35%_at_20%_20%,rgba(255,255,255,0.25)_0%,rgba(255,255,255,0)_70%)] before:opacity-40 before:blur-2xl after:content-[''] after:absolute after:inset-0 after:z-[1] after:bg-[radial-gradient(50%_40%_at_80%_60%,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0)_70%)] after:opacity-35 after:blur-3xl">
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex flex-col items-center gap-2"
        >
          <span className="font-display text-[60px] sm:text-[68px] lg:text-[76px] tracking-[0.18em] text-primary neon-orange">
            ARCHIES
          </span>
          <span className="font-script text-[30px] sm:text-[34px] lg:text-[38px] text-secondary neon-pink">
            Restro
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="font-display text-[46px] sm:text-[60px] lg:text-[74px] font-bold hero-glow bg-gradient-to-r from-violet-light via-[#c084fc] to-secondary bg-clip-text text-transparent"
        >
          Eat. Drink. Chill. Repeat.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-5 text-[14px] sm:text-[16px] lg:text-[18px] uppercase tracking-[0.2em] text-[#D7C7E8]"
        >
          Near IIT Roorkee • Lounge • Bar
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/book?type=table"
            className="group relative flex h-[70px] w-[320px] items-center justify-center gap-3 rounded-full border border-[#ff8a2a] bg-black/45 text-white shadow-[0_0_26px_rgba(255,138,42,0.55)] transition hover:scale-[1.04] hover:shadow-[0_0_36px_rgba(255,138,42,0.9)]"
          >
            <span className="text-xl">🍽️</span>
            <span className="text-base font-semibold">Book a Table</span>
            <span className="text-lg transition group-hover:translate-x-1">›</span>
          </Link>
          <Link
            href="/book?type=cabin"
            className="group relative flex h-[70px] w-[320px] items-center justify-center gap-3 rounded-full border border-[#b46bff] bg-black/45 text-white shadow-[0_0_26px_rgba(180,107,255,0.55)] transition hover:scale-[1.04] hover:shadow-[0_0_36px_rgba(180,107,255,0.9)]"
          >
            <span className="text-xl">🛋️</span>
            <span className="text-base font-semibold">Book a Private Cabin</span>
            <span className="text-lg transition group-hover:translate-x-1">›</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-10 grid w-full max-w-[1100px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {cards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-white/15 bg-black/45 px-4 py-3 text-left text-white/85 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{card.icon}</span>
                <div>
                  <p className="text-sm font-semibold">{card.label}</p>
                  {card.sub && <p className="text-xs text-white/60">{card.sub}</p>}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/40">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mt-2 h-3 w-1.5 rounded-full bg-white/70"
          />
        </div>
      </motion.div>
    </section>
  );
}
