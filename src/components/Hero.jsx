import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { STATS } from "../data/site";
import Typewriter from "./Typewriter";

const SHOWREEL = "/showreel.mp4";

export default function Hero() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Some browsers (esp. on macOS Chrome) don't honor autoplay attr after HMR.
  // Force-play after mount.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    v.addEventListener("canplay", tryPlay);
    return () => v.removeEventListener("canplay", tryPlay);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-black"
    >
      {/* Showreel video — first child, normal positioning + isolation on parent */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/showreel-poster.jpg"
          src={SHOWREEL}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* lighter overlays so the video reads through */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/85" />
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background:
              "radial-gradient(ellipse at 65% 45%, rgba(239,6,6,0.28), transparent 60%)",
          }}
        />
      </motion.div>

      {/* Top status bar */}
      <motion.div
        style={{ opacity }}
        className="absolute top-20 inset-x-0 px-6 md:px-10 z-10"
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between label text-bone/50">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-red animate-pulse" />
            <span>Showreel · 2026</span>
          </div>
          <div className="hidden md:block">An AI video production studio</div>
        </div>
      </motion.div>

      {/* Center content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-10 pt-40 pb-32"
      >
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-red animate-ping" />
            <span className="relative w-2 h-2 rounded-full bg-red" />
          </span>
          <span className="label text-bone/85">
            Generative cinema, end-to-end
          </span>
        </motion.div>

        {/* Wordmark — types itself ONCE on landing; the A's get a different font + red */}
        <h1 className="mt-8 wordmark text-bone text-[13.5vw] whitespace-nowrap">
          <Typewriter
            text="AUGMENTABLES"
            speed={115}
            startDelay={500}
            highlightChar="A"
            highlightClass="wm-a"
          />
        </h1>

        {/* Tagline serif */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl flex items-baseline gap-4"
        >
          <span className="hidden md:block w-12 h-px bg-red translate-y-[-6px]" />
          <p className="serif text-3xl md:text-5xl leading-[1.05] text-bone/95">
            We make <span className="text-red">films</span> the way the next
            decade will <span className="text-red">remember them.</span>
          </p>
        </motion.div>

        {/* Two-col copy + CTA */}
        <div className="mt-14 grid grid-cols-12 gap-6 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.9 }}
            className="col-span-12 md:col-span-6 text-bone/80 text-lg leading-snug"
          >
            AUGMENTABLES is an AI-native video production studio. We direct,
            shoot, generate, composite, and finish — short films, brand cinema,
            music videos, and the projects that haven't been categorised yet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.9 }}
            className="col-span-12 md:col-span-6 flex md:justify-end items-center gap-3 flex-wrap"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-red text-black font-medium overflow-hidden red-glow"
            >
              <span>Watch the reel</span>
              <span className="grid place-items-center w-9 h-9 rounded-full bg-black text-red group-hover:rotate-45 transition">
                ▶
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full glass text-bone tech-link"
            >
              Start a project
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom stats bar */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-0 inset-x-0 border-t border-white/10 glass-dark"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + i * 0.08, duration: 0.6 }}
              className="flex items-baseline gap-3"
            >
              <span className="label text-bone/50">{s.k}</span>
              <span className="text-bone font-semibold text-2xl tracking-tight">
                {s.v}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
