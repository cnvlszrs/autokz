const brands = [
  "TOYOTA", "BMW", "MERCEDES-BENZ", "LEXUS", "PORSCHE",
  "AUDI", "LAND ROVER", "KIA", "HYUNDAI", "GENESIS",
];

export default function Marquee() {
  const row = [...brands, ...brands];
  return (
    <section className="relative py-8 border-y border-white/5 overflow-hidden bg-coal/50">
      <div className="flex whitespace-nowrap animate-marquee will-change-transform">
        {row.map((b, i) => (
          <span key={i} className="mx-8 flex items-center gap-8 font-display text-sm tracking-[0.3em] text-zinc-600">
            {b}
            <span className="w-1.5 h-1.5 rounded-full bg-amber/40" />
          </span>
        ))}
      </div>
    </section>
  );
}
