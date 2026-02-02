const nights = [
  { title: "Happy Hour", time: "5-9 PM", icon: "🍻" },
  { title: "Ladies Night", time: "Thursdays", icon: "👑" },
  { title: "Student Discount", time: "All Day", icon: "🎓" },
];

export default function EventsSection() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <h2 className="text-center font-display text-3xl text-white">
          Special Events & Nights
        </h2>
        <div className="mx-auto mt-3 h-px w-24 bg-secondary/40" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr_0.8fr]">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[url('/images/restro.png')] bg-cover bg-center shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-black/55" />
            <div className="relative z-10 p-6 text-white">
              <h3 className="text-2xl font-semibold text-primary font-display">
                Open Mic
              </h3>
              <p className="text-sm text-white/70">Friday · 9 PM</p>
              <div className="mt-6 flex gap-3 text-center">
                {[
                  { value: "19", label: "DAYS" },
                  { value: "15", label: "HRS" },
                  { value: "99", label: "MIN" },
                  { value: "35", label: "SEC" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/10 bg-black/40 px-3 py-2"
                  >
                    <p className="text-lg font-semibold text-white">{item.value}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[url('/images/restro.png')] bg-cover bg-center shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-black/55" />
            <div className="relative z-10 p-6 text-white">
              <h3 className="text-2xl font-semibold text-secondary font-display">
                Happy Hour
              </h3>
              <p className="text-sm text-white/70">5-9 PM Half Price Drinks</p>
              <div className="mt-4 flex gap-3">
                <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em]">
                  Ladies Night
                </span>
                <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em]">
                  Thursdays
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary p-[1px] text-white shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
            <div className="rounded-2xl bg-black/60 p-6">
              <div className="space-y-4 text-sm text-white/70">
                {nights.map((night) => (
                  <div key={night.title} className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span>{night.icon}</span>
                      {night.title}
                    </span>
                    <span>{night.time}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full rounded-full border border-primary/70 bg-black/40 py-2 text-sm font-semibold text-primary shadow-[0_0_18px_rgba(255,122,24,0.5)] transition hover:text-white">
                Reserve
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
