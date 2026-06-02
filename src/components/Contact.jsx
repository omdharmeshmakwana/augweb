import { motion } from "framer-motion";
import { CONTACT_EMAIL, CONTACT_SUBJECT, CONTACT_BODY } from "../data/site";

export default function Contact() {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    CONTACT_SUBJECT
  )}&body=${encodeURIComponent(CONTACT_BODY)}`;

  return (
    <section
      id="contact"
      className="relative bg-black py-32 md:py-40 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vmin] h-[70vmin] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(239,6,6,0.5), rgba(239,6,6,0.05) 50%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6">
        <div className="col-span-12 mb-8">
          <div className="label text-bone/55 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-red" />
            Start a project
          </div>
        </div>

        {/* Left: headline + CTA */}
        <div className="col-span-12 lg:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[12vw] md:text-[8.5vw] leading-[0.85] tracking-tight text-bone"
          >
            Have a film
            <br />
            in your head?
            <br />
            <span className="serif text-red">Let's shoot it.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8 max-w-xl text-bone/70 text-lg leading-snug"
          >
            We take on a small slate each quarter — short films, brand cinema,
            music videos, and the projects that haven't been named yet. Tell us
            what you're imagining, and we'll write back in two business days.
          </motion.p>

          <motion.a
            href={mailto}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.35 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            className="group relative mt-12 inline-flex items-center gap-5 pl-7 pr-2 py-2 rounded-full bg-red text-black overflow-hidden red-glow"
          >
            <span className="display text-2xl md:text-3xl tracking-tight">
              Contact us
            </span>
            <span className="relative grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-black text-red overflow-hidden">
              <span className="text-2xl">✉</span>
            </span>
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </motion.a>

          <div className="mt-5 label text-bone/50">
            Opens your mail · to {CONTACT_EMAIL}
          </div>
        </div>

        {/* Right: light info panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="col-span-12 lg:col-span-4 self-end"
        >
          <div className="glass rounded-3xl p-7">
            <Row k="Email" v={CONTACT_EMAIL} />
            <Row k="Response" v="≤ 2 business days" />
            <Row k="Studio" v="Remote · Mumbai · Bangalore" />
            <Row k="Lead time" v="3–6 weeks" last />

            <div className="div-line my-6" />

            <div className="flex items-center justify-between">
              <span className="label text-bone/50">Find us</span>
              <div className="flex items-center gap-2">
                {["IG", "VM", "BE"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="grid place-items-center w-10 h-10 rounded-full glass-dark text-bone/80 text-[11px] font-semibold hover:text-red transition"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer wordmark */}
      <div className="relative mt-28 md:mt-36 max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="div-line mb-8" />
        <div className="wordmark text-[22vw] md:text-[16vw] leading-[0.85] text-bone/10 select-none">
          AUGMENTABLES
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 label text-bone/40">
          <span>© AUGMENTABLES — 2026</span>
          <span>An AI video production studio</span>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, last }) {
  return (
    <div
      className={`flex items-baseline justify-between gap-3 ${
        last ? "" : "border-b border-white/8"
      } pb-3 mb-3 last:mb-0`}
    >
      <span className="label text-bone/50">{k}</span>
      <span className="text-bone text-[14px] text-right break-all">{v}</span>
    </div>
  );
}
