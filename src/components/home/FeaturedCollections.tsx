"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const collections = [
  {
    id: "abstract",
    title: "Abstract",
    subtitle: "Raw forms. Bold colour.",
    pieces: "24 pieces",
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80",
    accent: "from-brand-orange/30",
    offset: "md:mt-0",
  },
  {
    id: "botanical",
    title: "Botanical",
    subtitle: "Nature, deconstructed.",
    pieces: "18 pieces",
    image: "https://images.unsplash.com/photo-1611117775350-ac3950990985?w=800&q=80",
    accent: "from-green-900/40",
    offset: "md:mt-16",
  },
  {
    id: "mughal-contemporary",
    title: "Mughal-Contemporary",
    subtitle: "Heritage meets the present.",
    pieces: "12 pieces",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
    accent: "from-amber-900/40",
    offset: "md:mt-8",
  },
  {
    id: "geometric",
    title: "Geometric",
    subtitle: "Sharp. Structural. Exact.",
    pieces: "20 pieces",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    accent: "from-blue-900/30",
    offset: "md:mt-24",
  },
];

export default function FeaturedCollections() {
  return (
    <section className="bg-brand-black px-6 md:px-10 py-24 md:py-32 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
        <div>
          <p className="section-label mb-3">— Collections</p>
          <h2 className="stencil-text text-[clamp(2.5rem,6vw,5rem)] text-brand-cream leading-none">
            FOUR WORLDS.<br />
            <span className="text-brand-orange">ONE STUDIO.</span>
          </h2>
        </div>
        <Link
          href="/collections"
          className="text-brand-cream text-sm font-bold uppercase tracking-widest hover:text-brand-orange transition-colors flex items-center gap-2"
        >
          View All Collections <span className="text-brand-orange text-lg">→</span>
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-start">
        {collections.map((col, i) => (
          <motion.div
            key={col.id}
            className={`group ${col.offset}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href={`/collections#${col.id}`} className="block">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-card raw-border">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${col.accent} to-transparent opacity-60`}
                />
                {/* Bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />

                {/* Piece count badge */}
                <div className="absolute top-4 right-4 bg-brand-black/80 backdrop-blur-sm px-3 py-1 border border-brand-border">
                  <span className="text-brand-muted text-[10px] font-bold uppercase tracking-widest">
                    {col.pieces}
                  </span>
                </div>
              </div>

              {/* Caption */}
              <div className="pt-4 pb-2 border-b border-brand-border">
                <h3 className="text-brand-cream font-bold text-lg uppercase tracking-tight group-hover:text-brand-orange transition-colors">
                  {col.title}
                </h3>
                <p className="text-brand-muted text-sm mt-1">{col.subtitle}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
