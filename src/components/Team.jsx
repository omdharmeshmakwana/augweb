import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { TEAM } from "../data/site";
import teamImg from "../assets/team.png";

// The image has 4 seated figures in evenly-divided red panels — one hover zone each.
const PANELS = TEAM.slice(0, 4);

// Details shown inside the hovered panel's own space — slides up from the bottom.
function PanelDetail({ m }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-2 bottom-2 z-20 glass-dark rounded-xl p-3 pointer-events-none"
    >
      <div className="display text-bone text-base leading-tight">{m.name}</div>
      <div className="text-bone/55 text-[11px] mt-0.5">{m.role}</div>
      <p className="text-bone/75 text-[11px] leading-snug mt-1.5">{m.bio}</p>
    </motion.div>
  );
}

export default function Team() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="team"
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 70%, #4A0202 0%, #1a0000 50%, #000 100%)",
      }}
    >
      {/* Top tag */}
      <div className="absolute top-8 right-8 z-20 label text-bone/75">
        [ OUR TEAM ]
      </div>

      {/* Headline */}
      <div className="relative px-6 md:px-12 pt-24 md:pt-32 pb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="display text-bone text-5xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tight max-w-5xl"
          style={{ fontWeight: 800 }}
        >
          MEET EXPERTS
          <br />
          BEHIND THE
          <br />
          <span className="text-red-grad">INNOVATION</span>
        </motion.h2>
      </div>

      {/* Stage: the team image with 4 hover zones */}
      <div className="relative mx-auto px-6 md:px-12 z-10">
        <div
          className="relative w-full overflow-hidden rounded-2xl"
          onMouseLeave={() => setHovered(null)}
        >
          {/* The image itself, used directly — cropped to a shorter, tighter band */}
          <img
            src={teamImg}
            alt="The Augmentables team"
            className="block w-full h-[300px] md:h-[360px] object-cover object-center select-none"
            draggable={false}
          />

          {/* Four hover zones, one per seated figure */}
          <div className="absolute inset-0 flex">
            {PANELS.map((m, i) => {
              const isHovered = hovered === i;
              const isDimmed = hovered !== null && hovered !== i;
              return (
                <motion.div
                  key={m.name}
                  onMouseEnter={() => setHovered(i)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="relative flex-1 h-full cursor-pointer"
                >
                  {/* Dim the figures that aren't hovered */}
                  <div
                    className="absolute inset-0 bg-black transition-opacity duration-500 pointer-events-none"
                    style={{ opacity: isDimmed ? 0.55 : 0 }}
                  />

                  {/* Spotlight glow on the hovered figure */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          boxShadow: "inset 0 0 80px rgba(255, 230, 230, 0.30)",
                          background:
                            "radial-gradient(ellipse at 50% 55%, rgba(255,80,80,0.18), transparent 70%)",
                        }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Number tick */}
                  <div className="absolute top-3 left-3 label text-bone/55">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Details shown within this panel's own space */}
                  <AnimatePresence>
                    {isHovered && <PanelDetail m={m} />}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer caption */}
      <div className="relative px-6 md:px-12 pb-20 pt-10 flex items-end justify-between gap-6 text-bone/55 text-sm">
        <p className="max-w-md">
          A small, senior crew — every project gets every one of us. Hover any
          panel to meet the maker.
        </p>
        <div className="label text-bone/45">
          STUDIO · {String(PANELS.length).padStart(2, "0")} HEADS
        </div>
      </div>
    </section>
  );
}
