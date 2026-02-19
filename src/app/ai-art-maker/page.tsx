"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const styleOptions = [
  { id: "abstract", label: "Abstract" },
  { id: "botanical", label: "Botanical" },
  { id: "mughal", label: "Mughal" },
  { id: "geometric", label: "Geometric" },
  { id: "street", label: "Street" },
  { id: "minimal", label: "Minimal" },
];

const sizeOptions = [
  { id: "12x18", label: '12"×18"', sub: "Small" },
  { id: "18x24", label: '18"×24"', sub: "Medium" },
  { id: "24x36", label: '24"×36"', sub: "Large" },
  { id: "custom", label: "Custom", sub: "Any size" },
];

interface GeneratedResult {
  enhancedPrompt: string;
  title: string;
  caption: string;
}

const examplePrompts = [
  "A chaotic cityscape at midnight, neon reflections on wet streets, raw and gritty, inspired by Mumbai's chaos and beauty",
  "Mughal garden reimagined in neon — geometric flower patterns dissolving into abstract noise",
  "The feeling of a monsoon arriving — dark skies, that pre-rain electricity, mango trees bending",
  "Minimalist mountain landscape with pure geometry, inspired by the Himalayas at dusk",
];

export default function AIArtMakerPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("abstract");
  const [selectedSize, setSelectedSize] = useState("18x24");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style: selectedStyle, size: selectedSize }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromptChange = (value: string) => {
    setPrompt(value);
    setCharCount(value.length);
  };

  const whatsappMessage = result
    ? encodeURIComponent(
        `Hi Banaawat! I used the AI Art Maker and got this enhanced prompt.\n\n*Title:* ${result.title}\n\n*Enhanced Prompt:*\n${result.enhancedPrompt}\n\n*Size:* ${selectedSize}"\n*Style:* ${selectedStyle}\n\nCan you create this canvas for me?`
      )
    : "";

  return (
    <div className="min-h-screen bg-brand-black pt-24">
      {/* Header */}
      <div className="relative border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 noise opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[700px] h-[400px] bg-brand-orange/8 rounded-full blur-[120px] pointer-events-none" />

        <div className="px-6 md:px-10 py-16 md:py-24 max-w-[1600px] mx-auto relative z-10">
          <motion.p
            className="section-label mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ◼ AI Art Maker — Banaawat's Differentiator
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              className="stencil-text text-[clamp(2.5rem,7vw,6.5rem)] text-brand-cream leading-none"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              DESCRIBE YOUR WALL.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              className="stencil-text text-[clamp(2.5rem,7vw,6.5rem)] text-brand-orange leading-none"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              WE'LL MAKE THE ART.
            </motion.h1>
          </div>
          <motion.p
            className="text-brand-cream/60 text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Type your raw idea below. Our AI turns it into a gallery-worthy art prompt — then our studio brings it to life on canvas in 7 days.
          </motion.p>
        </div>
      </div>

      {/* Main tool */}
      <div className="px-6 md:px-10 py-16 md:py-20 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-20">
          {/* Input panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Prompt textarea */}
            <div className="mb-8">
              <label className="section-label block mb-3">
                01 — Your Idea
              </label>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => handlePromptChange(e.target.value)}
                  placeholder="A chaotic cityscape at midnight, neon reflections on wet streets, raw and gritty, inspired by Mumbai..."
                  rows={6}
                  maxLength={500}
                  className="w-full bg-brand-surface border-2 border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 text-sm md:text-base leading-relaxed p-5 resize-none outline-none transition-colors duration-200 font-sans"
                />
                <span className="absolute bottom-3 right-4 text-brand-muted text-xs font-mono">
                  {charCount}/500
                </span>
              </div>

              {/* Example prompts */}
              <div className="mt-3">
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-2">
                  Try an example:
                </p>
                <div className="flex flex-col gap-1.5">
                  {examplePrompts.map((ex, i) => (
                    <button
                      key={i}
                      onClick={() => handlePromptChange(ex)}
                      className="text-left text-brand-muted text-xs hover:text-brand-orange transition-colors leading-snug border-l-2 border-brand-border hover:border-brand-orange pl-3 py-1"
                    >
                      {ex.length > 80 ? ex.slice(0, 80) + "..." : ex}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Style selector */}
            <div className="mb-8">
              <label className="section-label block mb-3">
                02 — Style Direction
              </label>
              <div className="flex flex-wrap gap-2">
                {styleOptions.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStyle(s.id)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                      selectedStyle === s.id
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted hover:text-brand-cream hover:border-brand-cream bg-transparent"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-10">
              <label className="section-label block mb-3">
                03 — Canvas Size
              </label>
              <div className="grid grid-cols-4 gap-2">
                {sizeOptions.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSize(s.id)}
                    className={`border p-3 text-center transition-colors ${
                      selectedSize === s.id
                        ? "bg-brand-orange text-brand-black border-brand-orange"
                        : "border-brand-border text-brand-muted hover:text-brand-cream hover:border-brand-cream"
                    }`}
                  >
                    <div className="text-xs font-bold uppercase tracking-tight">
                      {s.label}
                    </div>
                    <div className="text-[10px] mt-0.5 opacity-70">{s.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className={`w-full py-5 font-bold text-sm uppercase tracking-[0.2em] transition-all duration-200 ${
                isLoading || !prompt.trim()
                  ? "bg-brand-border text-brand-muted cursor-not-allowed"
                  : "bg-brand-orange text-brand-black hover:bg-brand-cream"
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="inline-block w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
                  Crafting Your Art Prompt...
                </span>
              ) : (
                "Generate Art Prompt →"
              )}
            </button>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 border border-red-800 bg-red-950/30 px-4 py-3 text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}
          </motion.div>

          {/* Output panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              {!result && !isLoading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full"
                >
                  <div className="border-2 border-dashed border-brand-border aspect-[4/5] flex flex-col items-center justify-center text-center p-8 relative overflow-hidden">
                    <div className="absolute inset-0 noise opacity-20 pointer-events-none" />
                    <div className="relative z-10">
                      <div className="w-16 h-px bg-brand-orange mx-auto mb-6" />
                      <p className="text-brand-muted text-xs uppercase tracking-[0.3em] mb-3">
                        Your canvas mockup
                      </p>
                      <p className="text-brand-cream/30 text-sm leading-relaxed max-w-[240px]">
                        Describe your idea and hit "Generate" to see your enhanced art prompt and canvas preview.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="border border-brand-border bg-brand-surface aspect-[4/5] flex flex-col items-center justify-center p-8 relative overflow-hidden">
                    <div className="absolute inset-0 noise opacity-30 pointer-events-none" />
                    <div className="relative z-10 text-center">
                      <div className="flex gap-1 justify-center mb-6">
                        {[0, 1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1.5 h-8 bg-brand-orange"
                            animate={{ scaleY: [1, 2, 1] }}
                            transition={{
                              duration: 0.8,
                              repeat: Infinity,
                              delay: i * 0.15,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                      </div>
                      <p className="text-brand-orange text-xs font-bold uppercase tracking-[0.3em]">
                        AI is crafting your prompt...
                      </p>
                      <p className="text-brand-muted text-xs mt-2">
                        Thinking like an art director
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {result && !isLoading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col gap-6"
                >
                  {/* Canvas mockup */}
                  <div className="relative border-2 border-brand-orange/40 bg-brand-surface overflow-hidden aspect-[4/3]">
                    <div className="absolute inset-0 noise opacity-40 pointer-events-none" />
                    <div className="absolute inset-0 flex flex-col items-start justify-end p-6 md:p-8">
                      <div className="max-w-full">
                        <p className="text-brand-orange text-[10px] font-bold uppercase tracking-[0.3em] mb-3">
                          ◼ Canvas Preview — {selectedSize}&quot;
                        </p>
                        <h3 className="stencil-text text-[clamp(1.5rem,4vw,2.5rem)] text-brand-cream leading-none mb-2">
                          {result.title}
                        </h3>
                        <p className="text-brand-cream/60 text-xs italic">
                          {result.caption}
                        </p>
                      </div>
                    </div>
                    {/* Decorative corner marks */}
                    <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-brand-orange/50" />
                    <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-brand-orange/50" />
                    <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-brand-orange/50" />
                    <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-brand-orange/50" />
                  </div>

                  {/* Enhanced prompt */}
                  <div className="border border-brand-border bg-brand-surface p-6">
                    <p className="section-label mb-3">Enhanced Art Prompt</p>
                    <p className="text-brand-cream/80 text-sm leading-relaxed">
                      {result.enhancedPrompt}
                    </p>
                  </div>

                  {/* Success + WhatsApp CTA */}
                  <div className="border border-brand-orange bg-brand-orange/5 p-6">
                    <p className="text-brand-orange text-xs font-bold uppercase tracking-[0.2em] mb-2">
                      ✓ Your custom canvas is ready to order
                    </p>
                    <p className="text-brand-cream/70 text-sm mb-4">
                      Send this prompt to our studio. We'll create and ship your canvas within <strong className="text-brand-cream">7 days</strong>.
                    </p>
                    <a
                      href={`https://wa.me/919999999999?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full btn-primary text-center"
                    >
                      Send to Studio via WhatsApp →
                    </a>
                    <p className="text-brand-muted text-[10px] text-center mt-3 uppercase tracking-widest">
                      WhatsApp message is pre-filled with your prompt
                    </p>
                  </div>

                  {/* Reset */}
                  <button
                    onClick={() => { setResult(null); setPrompt(""); setCharCount(0); }}
                    className="text-brand-muted text-xs uppercase tracking-widest hover:text-brand-cream transition-colors"
                  >
                    ← Try a different idea
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Process section */}
      <div className="border-t border-brand-border bg-brand-surface px-6 md:px-10 py-20">
        <div className="max-w-[1600px] mx-auto">
          <p className="section-label mb-8 text-center">— How It Works</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border">
            {[
              { step: "01", title: "Describe", body: "Tell us the vibe, mood, or scene you're imagining. Raw ideas are fine." },
              { step: "02", title: "AI Enhances", body: "Our AI transforms your idea into a detailed, gallery-worthy art prompt." },
              { step: "03", title: "We Create", body: "Our studio team designs the artwork based on your enhanced prompt." },
              { step: "04", title: "Ships in 7 Days", body: "Hand-finished canvas, packed and delivered to your space across India." },
            ].map((item) => (
              <div key={item.step} className="bg-brand-surface px-8 py-10">
                <p className="text-brand-orange text-4xl font-bold mb-4">{item.step}</p>
                <h4 className="text-brand-cream font-bold text-lg uppercase tracking-tight mb-2">
                  {item.title}
                </h4>
                <p className="text-brand-muted text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
