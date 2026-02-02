export default function SocialProof() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <div className="flex items-center justify-center gap-3 text-base uppercase tracking-[0.2em] text-white/70">
          <span>Tonight’s Vibes</span>
          <span className="text-secondary">›</span>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"].map((rot, index) => (
            <div
              key={index}
              className={`h-48 w-40 bg-white/90 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] ${rot}`}
            >
              <div className="h-full w-full bg-[url('/images/restro.png')] bg-cover bg-center" />
              <div className="mt-2 text-[10px] text-black/70">@rso_bistro</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
