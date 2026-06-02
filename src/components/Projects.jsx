import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { PROJECTS } from "../data/site";

function ProjectPanel({ p, i, total, progress }) {
  // Each panel "owns" a chunk of the overall progress
  const chunkStart = i / total;
  const chunkEnd = (i + 1) / total;
  const localProgress = useTransform(
    progress,
    [chunkStart - 0.1, chunkStart, chunkEnd, chunkEnd + 0.1],
    [0, 1, 1, 0]
  );

  // Image parallax across the panel
  const imgX = useTransform(progress, [chunkStart, chunkEnd], ["-6%", "6%"]);
  const imgScale = useTransform(
    progress,
    [chunkStart - 0.05, chunkStart + 0.3, chunkEnd - 0.05],
    [1.04, 1.12, 1.04]
  );

  // Title clip-path reveal (drives via opacity + translate too)
  const titleY = useTransform(
    progress,
    [chunkStart, chunkStart + 0.15],
    [60, 0]
  );
  const titleOpacity = useTransform(
    progress,
    [chunkStart, chunkStart + 0.15],
    [0, 1]
  );

  return (
    <div className="relative shrink-0 w-screen h-screen px-4 md:px-10 grid place-items-center">
      <motion.div
        style={{ opacity: localProgress }}
        className="relative w-full max-w-[1500px] h-[78vh] rounded-3xl overflow-hidden glass-dark"
      >
        {/* Image */}
        <motion.img
          src={p.img}
          alt={p.title}
          style={{ x: imgX, scale: imgScale }}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-bl from-red/15 to-transparent mix-blend-multiply" />

        {/* Frame ticks (cinema slate vibe) */}
        <div className="absolute top-0 inset-x-0 flex justify-between px-6 py-3 label text-bone/70">
          <span>REEL · {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <span>{p.client}</span>
          <span>{p.year}</span>
        </div>

        {/* Big number — film slate */}
        <div className="absolute top-6 right-6 wordmark text-bone/15 text-[18vw] leading-none select-none pointer-events-none">
          {p.id}
        </div>

        {/* Text block */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="absolute left-6 md:left-12 bottom-10 md:bottom-14 max-w-[760px]"
        >
          <div className="label text-bone/60">{p.client} — {p.year}</div>
          <h3 className="mt-3 wordmark text-bone text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            {p.title}
          </h3>
          <p className="mt-5 max-w-xl text-bone/80 text-[15px] md:text-base leading-relaxed">
            {p.blurb}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <button className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-red text-black font-medium red-glow">
              <span>Watch case</span>
              <span className="grid place-items-center w-9 h-9 rounded-full bg-black text-red group-hover:rotate-90 transition">
                ▶
              </span>
            </button>
            <span className="label text-bone/55">DCP · 24fps · 2K</span>
          </div>
        </motion.div>

        {/* Center play affordance — film print */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden lg:block">
          <div className="relative w-28 h-28 rounded-full border border-white/15 grid place-items-center">
            <div className="absolute inset-0 rounded-full animate-pulseRing border border-red/50" />
            <div className="w-20 h-20 rounded-full bg-red/20 backdrop-blur-md grid place-items-center text-bone text-3xl">
              ▶
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Smooth the raw scroll
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.5 });

  const total = PROJECTS.length;
  // Strip is `${total*100}vw` wide. Translate so each project gets one viewport of scroll.
  const x = useTransform(smooth, [0, 1], ["0vw", `-${(total - 1) * 100}vw`]);
  const reelX = useTransform(smooth, [0, 1], ["0%", "-30%"]);
  // counter
  const counter = useTransform(smooth, (v) =>
    String(
      Math.min(total, Math.max(1, Math.ceil(v * total + 0.0001)))
    ).padStart(2, "0")
  );

  return (
    <section
      id="work"
      ref={ref}
      className="relative bg-black"
      style={{ height: `${total * 100}vh` }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        {/* Big background reel wordmark — parallax */}
        <motion.div
          style={{ x: reelX }}
          aria-hidden
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 pointer-events-none select-none"
        >
          <div className="wordmark text-bone/[0.035] leading-none whitespace-nowrap text-[34vw]">
            REEL · REEL · REEL ·
          </div>
        </motion.div>

        {/* Header — pinned */}
        <div className="absolute top-0 inset-x-0 z-30 px-6 md:px-10 pt-24">
          <div className="max-w-[1600px] mx-auto flex items-end justify-between gap-6">
            <div>
              <div className="label text-bone/55 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red" />
                Selected work
              </div>
              <h2 className="mt-3 display text-4xl md:text-6xl text-bone tracking-tight leading-[1]">
                The <span className="serif text-red">reel</span>.
              </h2>
            </div>
            {/* counter */}
            <div className="glass rounded-2xl p-4 min-w-[140px]">
              <div className="label text-bone/45">Now showing</div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <motion.span className="wordmark text-red text-5xl leading-none">
                  {counter}
                </motion.span>
                <span className="text-bone/40 text-lg">
                  / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal strip */}
        <motion.div
          style={{ x, width: `${total * 100}vw` }}
          className="flex h-full will-change-transform"
        >
          {PROJECTS.map((p, i) => (
            <ProjectPanel
              key={p.id}
              p={p}
              i={i}
              total={total}
              progress={smooth}
            />
          ))}
        </motion.div>

        {/* Progress bar pinned to bottom */}
        <div className="absolute bottom-6 inset-x-0 z-30 px-6 md:px-10">
          <div className="max-w-[1600px] mx-auto glass-dark rounded-full p-1.5 flex items-center gap-3">
            <div className="label text-bone/50 pl-3">Scroll</div>
            <div className="flex-1 h-1 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: smooth, transformOrigin: "0% 50%" }}
                className="h-full bg-red origin-left"
              />
            </div>
            <div className="label text-bone/70 pr-3">Reel</div>
          </div>
        </div>

        {/* Soft red vignette */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at 80% 70%, rgba(239,6,6,0.18), transparent 60%)",
          }}
        />
      </div>
    </section>
  );
}
