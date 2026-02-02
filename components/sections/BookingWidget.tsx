export default function BookingWidget() {
  return (
    <aside className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-40">
      <div className="glass-card w-64 rounded-2xl p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition hover:scale-[1.02]">
        <h4 className="text-sm uppercase tracking-[0.2em] text-white/70">
          Quick Reserve
        </h4>
        <div className="mt-4 space-y-3 text-xs">
          <div>
            <label className="block text-white/60">Experience</label>
            <select className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white">
              <option>Table</option>
              <option>Cabin</option>
            </select>
          </div>
          <div>
            <label className="block text-white/60">Date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-white/60">Time</label>
            <input
              type="time"
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-white/60">Guests</label>
            <select className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white">
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>6</option>
            </select>
          </div>
          <button className="mt-2 w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-black shadow-[0_0_20px_rgba(255,122,24,0.5)] transition hover:scale-[1.02]">
            Reserve
          </button>
        </div>
      </div>
    </aside>
  );
}