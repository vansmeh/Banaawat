"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AITeaser() {
  return (
    <section className="relative bg-brand-surface border-y border-brand-border overflow-hidden">
      {/* Noise */}
      <div className="absolute inset-0 noise opacity-40 pointer-events-none" />

      {/* Orange glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-brand-orange/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 px-6 md:px-10 py-24 md:py-32 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="section-label mb-4">— AI Art Maker</p>
            <h2 className="stencil-text text-[clamp(2.5rem,5vw,4.5rem)] text-brand-cream leading-none mb-6">
              DESCRIBE IT.<br />
              <span className="text-brand-orange">WE PRINT IT.</span>
            </h2>
            <p className="text-brand-cream/70 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Tell us the vibe. Our AI turns your raw idea into a gallery-worthy prompt — then we bring it to life on canvas, shipped to your door in 7 days.
            </p>
            <Link href="/ai-art-maker" className="btn-primary inline-block">
              Try the AI Art Maker →
            </Link>
          </motion.div>

          {/* Right — mockup */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Prompt input mockup */}
            <div className="bg-brand-card border border-brand-border p-6 md:p-8">
              <div className="mb-4">
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-3">Your Prompt</p>
                <div className="bg-brand-black border border-brand-border p-4 text-brand-cream/60 text-sm leading-relaxed italic">
                  "A chaotic cityscape at midnight, neon reflections on wet streets, raw and gritty, inspired by Mumbai..."
                </div>
              </div>

              {/* Style chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {["Abstract", "Street", "Minimal", "Botanical", "Mughal", "Geometric"].map((s) => (
                  <span
                    key={s}
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                      s === "Street"
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Canvas mockup */}
              <div className="relative bg-brand-black border border-brand-orange/30 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 noise opacity-30" />
                <div className="relative z-10 text-center px-6">
                  <div className="w-12 h-px bg-brand-orange mx-auto mb-4" />
                  <p className="text-brand-orange text-xs font-bold uppercase tracking-[0.3em] mb-2">
                    Enhanced Prompt Generated
                  </p>
                  <p className="text-brand-cream/40 text-xs leading-relaxed">
                    Canvas mockup appears here after generation
                  </p>
                </div>
              </div>

              <button className="mt-4 w-full bg-brand-orange text-brand-black font-bold uppercase tracking-widest text-sm py-3 hover:bg-brand-cream transition-colors">
                Generate Art Prompt →
              </button>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-3 -right-3 w-full h-full border border-brand-orange/20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
