import { SERVICES } from "../data/site";

export default function Marquee() {
  const items = [...SERVICES, ...SERVICES, ...SERVICES];
  return (
    <section className="relative py-10 border-y border-white/8 bg-black overflow-hidden">
      <div className="marquee-track gap-12 pr-12">
        {items.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-12 shrink-0 text-bone/50 tracking-tight"
          >
            <span className="serif text-3xl md:text-5xl">{s}</span>
            <span className="w-2 h-2 rotate-45 bg-red shrink-0" />
          </div>
        ))}
      </div>
    </section>
  );
}
