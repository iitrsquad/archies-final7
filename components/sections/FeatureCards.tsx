const features = [
  { icon: "❤️", title: "Private Cabins", subtitle: "for Couples" },
  { icon: "🍺", title: "Student-Friendly", subtitle: "Drinks" },
  { icon: "🎵", title: "Vibes & Music" },
  { icon: "🚬", title: "Smoking Lounge Zone" },
];

export default function FeatureCards() {
  return (
    <section className="relative -mt-10 z-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card rounded-2xl px-5 py-4 text-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <p className="text-sm font-semibold">{feature.title}</p>
                  {feature.subtitle && (
                    <p className="text-xs text-white/70">{feature.subtitle}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
