"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "500+", label: "Canvases Delivered" },
  { value: "80+", label: "Design Partners" },
  { value: "7 Days", label: "Turnaround" },
  { value: "12+", label: "Cities Covered" },
];

const clientTypes = [
  "Interior Designers",
  "Architects",
  "Specialty Cafes",
  "Co-Working Spaces",
  "Hotels & Resorts",
  "Corporate Offices",
];

const testimonials = [
  {
    quote: "Banaawat is our go-to for every project. The quality is consistent, the turnaround is fast, and they actually understand design language.",
    author: "Priya Mehta",
    role: "Principal Designer, Studio M",
    city: "Mumbai",
  },
  {
    quote: "We've done 3 cafe fit-outs with Banaawat. Every time, the art lands exactly right — not too corporate, not too gallery.",
    author: "Rahul Nair",
    role: "Co-founder, The Slow Drip Cafe",
    city: "Bangalore",
  },
  {
    quote: "The AI art maker is actually insane. I describe a brief, get a prompt, send it to them — and the piece shows up looking better than I imagined.",
    author: "Aditi Sharma",
    role: "Freelance Architect",
    city: "Delhi",
  },
];

export default function SocialProof() {
  return (
    <>
      {/* Stats section */}
      <section className="bg-brand-black border-b border-brand-border px-6 md:px-10 py-16">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="bg-brand-black px-8 py-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="stencil-text text-[clamp(2rem,5vw,3.5rem)] text-brand-orange leading-none">
                  {stat.value}
                </p>
                <p className="text-brand-muted text-sm mt-2 uppercase tracking-wider font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by bar */}
      <section className="bg-brand-surface border-b border-brand-border px-6 md:px-10 py-12">
        <div className="max-w-[1600px] mx-auto">
          <p className="section-label text-center mb-8">
            Trusted by interior designers, architects & cafes across India
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {clientTypes.map((type) => (
              <span
                key={type}
                className="border border-brand-border text-brand-muted text-xs font-bold uppercase tracking-wider px-4 py-2"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-black px-6 md:px-10 py-24 md:py-32 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-3">— From the Trade</p>
            <h2 className="stencil-text text-[clamp(2rem,4vw,3.5rem)] text-brand-cream leading-none">
              WHAT THE PROS SAY.
            </h2>
          </div>
          <Link
            href="/b2b"
            className="text-brand-orange text-sm font-bold uppercase tracking-widest hover:text-brand-cream transition-colors self-end md:self-auto"
          >
            Join the Trade Program →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className={`bg-brand-card border border-brand-border p-8 ${i === 1 ? "md:mt-8" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="text-brand-orange text-3xl font-bold mb-4 leading-none">"</div>
              <p className="text-brand-cream/80 text-sm leading-relaxed mb-6">
                {t.quote}
              </p>
              <div className="border-t border-brand-border pt-4">
                <p className="text-brand-cream text-sm font-bold">{t.author}</p>
                <p className="text-brand-muted text-xs mt-1">{t.role}</p>
                <p className="text-brand-orange text-xs font-bold uppercase tracking-wider mt-1">
                  {t.city}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
