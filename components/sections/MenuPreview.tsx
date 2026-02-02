const menuCards = [
  {
    title: "Private Cabins",
    subtitle: "for Couples",
    tag: "Romantic",
    ring: "ring-secondary/40",
    accent: "text-secondary",
    icon: "❤️",
  },
  {
    title: "Loaded Nachos",
    subtitle: "+179",
    tag: "Student Budget",
    ring: "ring-primary/40",
    accent: "text-primary",
    icon: "🍻",
  },
  {
    title: "Classic Mojito",
    subtitle: "+179",
    tag: "Signature Cocktail",
    ring: "ring-secondary/40",
    accent: "text-secondary",
    icon: "🍸",
  },
];

export default function MenuPreview() {
  return (
    <section className="relative py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <h2 className="text-center font-display text-3xl text-white">
          Explore Our Menu
        </h2>
        <div className="mx-auto mt-3 h-px w-24 bg-secondary/40" />
        <div className="mx-auto mt-8 grid gap-6 lg:grid-cols-[repeat(3,minmax(0,1fr))_320px]">
          {menuCards.map((card) => (
            <div
              key={card.title}
              className={`relative h-48 overflow-hidden rounded-2xl border border-white/10 bg-[url('/images/restro.png')] bg-cover bg-center shadow-[0_15px_45px_rgba(0,0,0,0.45)] ring-1 ${card.ring}`}
            >
              <div className="absolute inset-0 bg-black/45" />
              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
                <span className="w-fit rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                  {card.tag}
                </span>
                <h3 className="mt-2 text-lg font-semibold">
                  {card.title} {card.subtitle && <span className={card.accent}>{card.subtitle}</span>}
                </h3>
              </div>
              <span className="absolute bottom-4 right-4 text-xl">{card.icon}</span>
            </div>
          ))}

          <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
            <div className="rounded-2xl bg-black/60 p-6">
              <h3 className="text-lg font-semibold text-secondary">Reserve Your Spot</h3>
              <div className="mt-4 space-y-3 text-sm text-white/70">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3 py-2">
                  <span>Experience</span>
                  <span className="text-white/90">Tables</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3 py-2">
                  <span>Time</span>
                  <span className="text-white/90">8:00 PM</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3 py-2">
                  <span>Guests</span>
                  <span className="text-white/90">2</span>
                </div>
                <button className="mt-2 w-full rounded-full border border-primary/70 bg-black/40 py-2 text-sm font-semibold text-primary shadow-[0_0_20px_rgba(255,122,24,0.5)] transition hover:text-white">
                  Reserve
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            className="relative inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-secondary hover:text-white after:content-[''] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-secondary after:transition hover:after:scale-x-100"
            href="/menu"
          >
            See Full Menu →
          </a>
        </div>
      </div>
    </section>
  );
}
