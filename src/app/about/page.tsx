"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const processSteps = [
  {
    number: "01",
    title: "AI-Assisted Design",
    desc: "We use AI to explore directions fast — hundreds of concepts in hours, not weeks. Then we edit with taste.",
  },
  {
    number: "02",
    title: "Hand-Curated",
    desc: "Every piece that leaves our studio has been reviewed by a human. AI generates. We judge.",
  },
  {
    number: "03",
    title: "Printed in India",
    desc: "High-resolution archival printing on premium canvas, finished in-house. No third-party fulfillment centres.",
  },
  {
    number: "04",
    title: "Delivered Fast",
    desc: "7-day turnaround, every time. Because your projects don't wait for art to arrive six weeks late.",
  },
];

const values = [
  {
    title: "No Generic",
    desc: "We refuse to make art that looks like it came from a bulk print-on-demand catalogue. Every design earns its place.",
  },
  {
    title: "B2B First",
    desc: "We built the whole business around design professionals. The pricing, the process, the communication — all of it.",
  },
  {
    title: "India-Aware",
    desc: "We're not importing a Western aesthetic and calling it art. We're building something that knows where it's from.",
  },
  {
    title: "Obsessively Fast",
    desc: "7 days isn't a marketing number. It's a commitment baked into how we operate. Projects move fast. Art should too.",
  },
];

const teamMembers = [
  { name: "Founder", role: "Creative Director", city: "Mumbai" },
  { name: "Co-founder", role: "Operations & Trade", city: "Delhi" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black pt-24">
      {/* Hero */}
      <div className="relative border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 noise opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="px-6 md:px-10 py-16 md:py-24 max-w-[1600px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <motion.p
              className="section-label mb-4"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              ◼ About Banaawat
            </motion.p>
            <div className="overflow-hidden">
              <motion.h1
                className="stencil-text text-[clamp(3rem,8vw,7rem)] text-brand-cream leading-none"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                WE STARTED
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                className="stencil-text text-[clamp(3rem,8vw,7rem)] text-brand-orange leading-none"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                BANAAWAT
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <p className="text-brand-cream/70 text-lg md:text-xl leading-relaxed font-light">
              Because good art shouldn't be generic. And it shouldn't take six weeks to arrive.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <section className="px-6 md:px-10 py-20 md:py-28 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left - label */}
          <div className="lg:col-span-3">
            <div className="sticky top-28">
              <p className="section-label">— The Story</p>
              <div className="w-px h-16 bg-brand-orange mt-4 ml-1" />
            </div>
          </div>

          {/* Right - copy */}
          <div className="lg:col-span-9 lg:max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-6 text-brand-cream/70 text-base md:text-lg leading-relaxed"
            >
              <p>
                We'd been working on commercial interiors in India for years. Hotels, cafes, co-working spaces, offices. Every project hit the same wall: the art.
              </p>
              <p>
                Generic prints from bulk catalogues. Stuff you've seen in every lobby, every meeting room, every chain cafe from Chennai to Chandigarh. Expensive originals that took months and cost a fortune. Nothing in between.
              </p>
              <p>
                We knew there was a gap. <span className="text-brand-cream font-medium">Original, high-quality canvas art at a price and speed that commercial projects could actually use.</span> Not compromising on either end.
              </p>
              <p>
                So we built Banaawat. A studio that uses AI-assisted design to produce work at scale without losing craft. A B2B operation that speaks the language of designers and architects. An Indian brand that doesn't pretend to be from anywhere else.
              </p>
              <p className="text-brand-cream font-medium text-xl">
                Art that belongs on the walls of the places people actually live and work in India.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-brand-border bg-brand-surface px-6 md:px-10 py-20">
        <div className="max-w-[1600px] mx-auto">
          <p className="section-label mb-12">— The Process</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                className="bg-brand-surface px-8 py-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-brand-orange stencil-text text-5xl mb-4">{step.number}</p>
                <h3 className="text-brand-cream font-bold text-lg uppercase tracking-tight mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 md:px-10 py-20 max-w-[1600px] mx-auto">
        <p className="section-label mb-12">— What We Stand For</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className="border border-brand-border bg-brand-card p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="stencil-text text-2xl text-brand-orange mb-3">{v.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-brand-border bg-brand-surface px-6 md:px-10 py-20">
        <div className="max-w-[1600px] mx-auto">
          <p className="section-label mb-12">— The Team</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Photo placeholder */}
                <div className="relative aspect-[3/4] bg-brand-card border border-brand-border overflow-hidden mb-4">
                  <div className="absolute inset-0 noise opacity-30 pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 border-2 border-brand-border mx-auto mb-3 flex items-center justify-center">
                        <span className="text-brand-muted text-xl">◼</span>
                      </div>
                      <p className="text-brand-muted text-xs uppercase tracking-widest">Photo coming soon</p>
                    </div>
                  </div>
                  {/* Corner accent */}
                  <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-brand-orange/40" />
                </div>
                <div>
                  <h4 className="text-brand-cream font-bold uppercase tracking-tight">{member.name}</h4>
                  <p className="text-brand-muted text-sm mt-1">{member.role}</p>
                  <p className="text-brand-orange text-xs font-bold uppercase tracking-wider mt-1">{member.city}</p>
                </div>
              </motion.div>
            ))}

            {/* Join placeholder */}
            <motion.div
              className="border-2 border-dashed border-brand-border aspect-[3/4] flex items-center justify-center p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div>
                <p className="text-brand-orange text-2xl mb-3">+</p>
                <p className="text-brand-muted text-sm leading-relaxed">
                  We're building the team. Want in?
                </p>
                <a
                  href="mailto:hello@banaawat.in"
                  className="mt-4 inline-block text-brand-orange text-xs font-bold uppercase tracking-widest hover:text-brand-cream transition-colors"
                >
                  hello@banaawat.in
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA footer */}
      <section className="border-t border-brand-border px-6 md:px-10 py-20 relative overflow-hidden">
        <div className="absolute inset-0 noise opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-brand-orange/8 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-[1600px] mx-auto relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="stencil-text text-[clamp(2rem,5vw,4rem)] text-brand-cream leading-none">
              READY TO<br />
              <span className="text-brand-orange">WORK TOGETHER?</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/collections" className="btn-primary">
              Browse Collections
            </Link>
            <Link href="/b2b" className="btn-outline">
              B2B Trade Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
