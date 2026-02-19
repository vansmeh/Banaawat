"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-brand-black overflow-hidden flex flex-col justify-end pb-16 md:pb-24">
      {/* Noise texture */}
      <div className="absolute inset-0 noise opacity-60 pointer-events-none" />

      {/* Orange accent glow - top right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid lines - decorative */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F5F0E8 1px, transparent 1px), linear-gradient(to bottom, #F5F0E8 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Stencil-style headline */}
      <div className="relative z-10 px-6 md:px-10 max-w-[1600px] mx-auto w-full">
        {/* Label */}
        <motion.p
          className="section-label mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          ◼ Canvas Art Studio — India
        </motion.p>

        {/* Main headline */}
        <div className="overflow-hidden">
          <motion.h1
            className="stencil-text text-[clamp(4rem,12vw,11rem)] text-brand-cream leading-[0.88] mb-2"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            ART THAT
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            className="stencil-text text-[clamp(4rem,12vw,11rem)] text-brand-orange leading-[0.88] mb-2 md:ml-[8vw]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.42 }}
          >
            HITS
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            className="stencil-text text-[clamp(4rem,12vw,11rem)] text-brand-cream leading-[0.88] md:ml-[3vw]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.54 }}
          >
            DIFFERENT
          </motion.h1>
        </div>

        {/* Sub-headline and CTAs */}
        <motion.div
          className="mt-12 md:mt-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <div className="max-w-md">
            <p className="text-brand-cream/70 text-base md:text-lg leading-relaxed font-light">
              Custom canvas art for commercial spaces.
              <br />
              <span className="text-brand-cream font-medium">B2B-first. India-made.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/collections" className="btn-primary">
              Explore Collections
            </Link>
            <Link href="/b2b" className="btn-outline">
              B2B Trade Enquiry
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Corner tag */}
      <motion.div
        className="absolute top-28 right-6 md:right-10 text-right"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <p className="text-brand-muted text-xs font-mono tracking-widest">
          EST. 2024
        </p>
        <p className="text-brand-muted text-xs font-mono tracking-widest mt-1">
          INDIA-MADE
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
      >
        <span className="text-brand-muted text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-orange to-transparent" />
      </motion.div>
    </section>
  );
}
