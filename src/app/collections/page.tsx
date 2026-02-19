"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type StyleFilter = "all" | "abstract" | "botanical" | "mughal" | "geometric";
type SizeFilter = "all" | "12x18" | "18x24" | "24x36";
type RoomFilter = "all" | "cafe" | "office" | "hotel" | "lobby";

interface Artwork {
  id: string;
  title: string;
  collection: StyleFilter;
  sizes: string[];
  room: RoomFilter[];
  image: string;
  price: number;
  b2bTier: "standard" | "premium";
  tall?: boolean;
}

const artworks: Artwork[] = [
  // Abstract
  {
    id: "abs-1",
    title: "Urban Decay No. 1",
    collection: "abstract",
    sizes: ["18x24", "24x36"],
    room: ["cafe", "office"],
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
    tall: true,
  },
  {
    id: "abs-2",
    title: "Chromatic Tension",
    collection: "abstract",
    sizes: ["12x18", "18x24", "24x36"],
    room: ["hotel", "lobby"],
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  {
    id: "abs-3",
    title: "Layered Frequencies",
    collection: "abstract",
    sizes: ["18x24", "24x36"],
    room: ["office", "lobby"],
    image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&q=80",
    price: 2700,
    b2bTier: "premium",
    tall: true,
  },
  {
    id: "abs-4",
    title: "Signal Loss",
    collection: "abstract",
    sizes: ["12x18", "18x24"],
    room: ["cafe", "office"],
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  // Botanical
  {
    id: "bot-1",
    title: "Monsoon Ferns",
    collection: "botanical",
    sizes: ["12x18", "18x24", "24x36"],
    room: ["cafe", "hotel"],
    image: "https://images.unsplash.com/photo-1611117775350-ac3950990985?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  {
    id: "bot-2",
    title: "Deconstructed Palm",
    collection: "botanical",
    sizes: ["18x24", "24x36"],
    room: ["lobby", "hotel"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    price: 2700,
    b2bTier: "premium",
    tall: true,
  },
  {
    id: "bot-3",
    title: "Night Bloom Series",
    collection: "botanical",
    sizes: ["12x18", "18x24"],
    room: ["cafe", "office"],
    image: "https://images.unsplash.com/photo-1490750967868-88df5691cc17?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  // Mughal-Contemporary
  {
    id: "mug-1",
    title: "Jaali Reimagined",
    collection: "mughal",
    sizes: ["18x24", "24x36"],
    room: ["hotel", "lobby"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
    price: 2700,
    b2bTier: "premium",
    tall: true,
  },
  {
    id: "mug-2",
    title: "Miniature Disrupted",
    collection: "mughal",
    sizes: ["12x18", "18x24"],
    room: ["cafe", "hotel"],
    image: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  {
    id: "mug-3",
    title: "Court of Echoes",
    collection: "mughal",
    sizes: ["24x36"],
    room: ["lobby", "hotel"],
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=600&q=80",
    price: 2700,
    b2bTier: "premium",
  },
  // Geometric
  {
    id: "geo-1",
    title: "Grid Intervention",
    collection: "geometric",
    sizes: ["12x18", "18x24", "24x36"],
    room: ["office", "cafe"],
    image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
    tall: true,
  },
  {
    id: "geo-2",
    title: "Fracture Lines",
    collection: "geometric",
    sizes: ["18x24", "24x36"],
    room: ["lobby", "office"],
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&q=80",
    price: 2700,
    b2bTier: "standard",
  },
  {
    id: "geo-3",
    title: "Isometric City",
    collection: "geometric",
    sizes: ["12x18", "18x24"],
    room: ["cafe", "office"],
    image: "https://images.unsplash.com/photo-1501366062246-723b4d3e4eb6?w=600&q=80",
    price: 2700,
    b2bTier: "premium",
  },
];

const styleFilters: { value: StyleFilter; label: string }[] = [
  { value: "all", label: "All Styles" },
  { value: "abstract", label: "Abstract" },
  { value: "botanical", label: "Botanical" },
  { value: "mughal", label: "Mughal-Contemporary" },
  { value: "geometric", label: "Geometric" },
];

const sizeFilters: { value: SizeFilter; label: string }[] = [
  { value: "all", label: "All Sizes" },
  { value: "12x18", label: '12"×18"' },
  { value: "18x24", label: '18"×24"' },
  { value: "24x36", label: '24"×36"' },
];

const roomFilters: { value: RoomFilter; label: string }[] = [
  { value: "all", label: "All Rooms" },
  { value: "cafe", label: "Cafe" },
  { value: "office", label: "Office" },
  { value: "hotel", label: "Hotel" },
  { value: "lobby", label: "Lobby" },
];

export default function CollectionsPage() {
  const [style, setStyle] = useState<StyleFilter>("all");
  const [size, setSize] = useState<SizeFilter>("all");
  const [room, setRoom] = useState<RoomFilter>("all");

  const filtered = artworks.filter((a) => {
    const matchStyle = style === "all" || a.collection === style;
    const matchSize = size === "all" || a.sizes.includes(size);
    const matchRoom = room === "all" || a.room.includes(room);
    return matchStyle && matchSize && matchRoom;
  });

  return (
    <div className="min-h-screen bg-brand-black pt-24">
      {/* Page header */}
      <div className="relative border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 noise opacity-40 pointer-events-none" />
        <div className="px-6 md:px-10 py-16 md:py-20 max-w-[1600px] mx-auto relative z-10">
          <p className="section-label mb-4">— All Collections</p>
          <h1 className="stencil-text text-[clamp(3rem,8vw,7rem)] text-brand-cream leading-none">
            THE <span className="text-brand-orange">CATALOGUE</span>
          </h1>
          <p className="text-brand-muted mt-4 text-base max-w-lg">
            {artworks.length} pieces across 4 collections. B2B pricing available. Custom sizes on request.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[73px] z-30 bg-brand-surface/95 backdrop-blur-sm border-b border-brand-border">
        <div className="px-6 md:px-10 py-4 max-w-[1600px] mx-auto overflow-x-auto">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 min-w-max sm:min-w-0">
            {/* Style filter */}
            <div className="flex items-center gap-2">
              <span className="text-brand-muted text-xs uppercase tracking-widest font-bold whitespace-nowrap">Style:</span>
              <div className="flex gap-2">
                {styleFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setStyle(f.value)}
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 border transition-colors whitespace-nowrap ${
                      style === f.value
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted hover:text-brand-cream hover:border-brand-cream"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size filter */}
            <div className="flex items-center gap-2">
              <span className="text-brand-muted text-xs uppercase tracking-widest font-bold whitespace-nowrap">Size:</span>
              <div className="flex gap-2">
                {sizeFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setSize(f.value)}
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 border transition-colors whitespace-nowrap ${
                      size === f.value
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted hover:text-brand-cream hover:border-brand-cream"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Room filter */}
            <div className="flex items-center gap-2">
              <span className="text-brand-muted text-xs uppercase tracking-widest font-bold whitespace-nowrap">Room:</span>
              <div className="flex gap-2">
                {roomFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setRoom(f.value)}
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 border transition-colors whitespace-nowrap ${
                      room === f.value
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted hover:text-brand-cream hover:border-brand-cream"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="px-6 md:px-10 py-4 max-w-[1600px] mx-auto">
        <p className="text-brand-muted text-xs uppercase tracking-widest">
          {filtered.length} pieces
        </p>
      </div>

      {/* Masonry-style grid */}
      <div className="px-6 md:px-10 pb-24 max-w-[1600px] mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-brand-muted text-lg">No pieces match your filters.</p>
            <button
              onClick={() => { setStyle("all"); setSize("all"); setRoom("all"); }}
              className="mt-4 text-brand-orange text-sm font-bold uppercase tracking-widest hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-0">
            {filtered.map((art, i) => (
              <ArtworkCard key={art.id} art={art} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* B2B CTA banner */}
      <div className="border-t border-brand-border bg-brand-surface px-6 md:px-10 py-16">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="section-label mb-2">— Trade Partners</p>
            <h3 className="stencil-text text-[clamp(1.5rem,3vw,2.5rem)] text-brand-cream leading-none">
              ORDER 5+ PIECES?<br />
              <span className="text-brand-orange">GET TRADE PRICING.</span>
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/b2b" className="btn-primary">
              See B2B Rates
            </Link>
            <Link href="/ai-art-maker" className="btn-outline">
              Create Custom Art
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArtworkCard({ art, index }: { art: Artwork; index: number }) {
  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in "${art.title}" from the ${art.collection} collection. Can you share more details?`
  );

  return (
    <motion.div
      className="break-inside-avoid mb-4 group"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
    >
      <div className="bg-brand-card border border-brand-border overflow-hidden">
        {/* Image */}
        <div className={`relative overflow-hidden ${art.tall ? "aspect-[2/3]" : "aspect-[4/3]"}`}>
          <Image
            src={art.image}
            alt={art.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Collection badge */}
          <div className="absolute top-3 left-3 bg-brand-black/80 backdrop-blur-sm px-2 py-1">
            <span className="text-brand-orange text-[10px] font-bold uppercase tracking-widest">
              {art.collection}
            </span>
          </div>

          {/* B2B badge */}
          {art.b2bTier === "premium" && (
            <div className="absolute top-3 right-3 bg-brand-orange px-2 py-1">
              <span className="text-brand-black text-[10px] font-bold uppercase tracking-widest">
                Premium
              </span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <a
              href={`https://wa.me/919999999999?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-orange text-brand-black text-xs font-bold uppercase tracking-wider py-2.5 text-center"
            >
              Enquire on WhatsApp →
            </a>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 border-t border-brand-border">
          <h3 className="text-brand-cream font-bold text-sm uppercase tracking-tight">
            {art.title}
          </h3>

          {/* Sizes */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {art.sizes.map((s) => (
              <span
                key={s}
                className="text-[10px] text-brand-muted border border-brand-border px-2 py-0.5 uppercase font-bold tracking-wider"
              >
                {s}&quot;
              </span>
            ))}
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-brand-cream text-sm font-bold">
              from ₹{art.price.toLocaleString()}
            </span>
            <span className="text-brand-muted text-[10px] uppercase tracking-widest">
              B2B from ₹2,100
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
