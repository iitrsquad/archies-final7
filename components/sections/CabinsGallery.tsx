import Link from "next/link";

const cabins = [
  { name: "Private", tag: "Couples", capacity: "2" },
  { name: "Cozy", tag: "Private", capacity: "3" },
  { name: "Couples", tag: "Cozy", capacity: "4" },
];

export default function CabinsGallery() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-3xl text-white">Cabins Gallery</h2>
          <Link href="/experiences" className="text-xs uppercase tracking-[0.2em] text-secondary">
            View All
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4">
          {cabins.map((cabin, index) => (
            <div
              key={`${cabin.name}-${index}`}
              className="relative h-56 min-w-[280px] flex-1 rounded-2xl bg-[url('/images/restro.png')] bg-cover bg-center shadow-[0_15px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="absolute inset-0 rounded-2xl bg-black/45" />
              <div className="absolute left-4 top-4 flex gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white">
                  {cabin.name}
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white">
                  {cabin.tag}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 text-sm text-white/90">
                Capacity {cabin.capacity}–4
              </div>
              <Link
                href="/book?type=cabin"
                className="absolute bottom-3 right-4 rounded-full border border-secondary/70 bg-black/40 px-4 py-2 text-xs text-white hover:shadow-[0_0_18px_rgba(255,101,178,0.6)]"
              >
                Book This Cabin
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
