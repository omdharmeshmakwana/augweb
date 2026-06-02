import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const backdropFilter = useTransform(
    scrollY,
    [0, 200],
    ["blur(10px) saturate(150%)", "blur(22px) saturate(160%)"]
  );
  const bg = useTransform(
    scrollY,
    [0, 200],
    ["rgba(0,0,0,0.2)", "rgba(0,0,0,0.6)"]
  );
  const [hover, setHover] = useState(null);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        background: bg,
      }}
      className="fixed top-0 inset-x-0 z-50 border-b border-white/5"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 grid place-items-center">
            <div className="absolute inset-0 rounded-md border border-red/40" />
            <div className="absolute inset-1 rounded-[3px] bg-red" />
            <span className="relative text-black font-black text-sm">A</span>
          </div>
          <div className="wordmark text-bone text-lg tracking-wide leading-none">
            AUGMENTABLES
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1 glass-dark rounded-full px-2 py-1.5">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="relative px-4 py-1.5 text-[13px] text-bone/80 hover:text-bone transition"
            >
              {hover === i && (
                <motion.span
                  layoutId="navhover"
                  className="absolute inset-0 rounded-full bg-red/15 border border-red/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{l.label}</span>
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group relative inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full glass-red text-bone text-[12px] tracking-wide overflow-hidden"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red animate-pulse" />
          <span>Booking Q3</span>
          <span className="ml-1 grid place-items-center w-7 h-7 rounded-full bg-red text-black font-bold text-base group-hover:rotate-45 transition">
            →
          </span>
        </a>
      </div>
    </motion.nav>
  );
}
