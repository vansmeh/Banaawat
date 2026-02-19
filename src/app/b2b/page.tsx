"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const pricingTiers = [
  {
    name: "Walk-in / Ad Hoc",
    price: "₹2,700",
    range: "1–4 pieces",
    perPiece: true,
    features: [
      "Full collection access",
      "Standard 7-day turnaround",
      "Email support",
    ],
    highlight: false,
  },
  {
    name: "Regular Designer",
    price: "₹2,400",
    range: "5–20 pieces",
    perPiece: true,
    features: [
      "11% saving vs. walk-in",
      "Priority production queue",
      "Dedicated WhatsApp line",
      "Early collection previews",
    ],
    highlight: false,
  },
  {
    name: "Project Rate",
    price: "₹2,100",
    range: "21–50 pieces",
    perPiece: true,
    features: [
      "22% saving vs. walk-in",
      "Dedicated account manager",
      "Custom size orders",
      "Batch shipping included",
      "Mood board consultations",
    ],
    highlight: true,
  },
  {
    name: "Institutional",
    price: "₹1,900",
    range: "51–200 pieces",
    perPiece: true,
    features: [
      "30% saving vs. walk-in",
      "White-label packaging option",
      "Dedicated account manager",
      "Site visit consultation",
      "Net-30 payment terms",
    ],
    highlight: false,
  },
  {
    name: "Key Account",
    price: "₹1,700",
    range: "200+ / annual",
    perPiece: true,
    features: [
      "37% saving vs. walk-in",
      "Annual supply contract",
      "Co-design workshops",
      "Priority allocation",
      "Custom collections",
      "Dedicated studio rep",
    ],
    highlight: false,
  },
];

const clientTypes = [
  {
    title: "Interior Designers",
    icon: "⬛",
    desc: "Specify art for client projects with confidence. Trade pricing, fast turnaround, consistent quality.",
  },
  {
    title: "Architects",
    icon: "◆",
    desc: "Commission site-specific art at scale. Custom sizes, custom briefs, delivered on your project timeline.",
  },
  {
    title: "Cafes & Restaurants",
    icon: "▲",
    desc: "Art that works as hard as your brand. Bold, original, and built for commercial spaces.",
  },
  {
    title: "Co-Working Spaces",
    icon: "●",
    desc: "Create environments people actually want to work in. Volume pricing for multi-location rollouts.",
  },
  {
    title: "Hotels & Resorts",
    icon: "◈",
    desc: "From lobby installations to room art. Consistent quality across every space, every floor.",
  },
  {
    title: "Corporate Offices",
    icon: "■",
    desc: "Brand the walls. Art that reflects your company's personality — not generic stock prints.",
  },
];

const benefits = [
  { title: "7-Day Turnaround", desc: "From order confirmation to delivery. Always." },
  { title: "Custom Sizing", desc: "No standard sizes required. We print to your exact specs." },
  { title: "Dedicated Manager", desc: "One point of contact for every project from Project Rate and above." },
  { title: "Early Access", desc: "Preview new collections before public release. First pick, always." },
  { title: "India-Wide Delivery", desc: "We ship to all major cities with trackable courier." },
  { title: "Quality Guarantee", desc: "Not happy? We reprint. No questions." },
];

const projectTypes = [
  "Residential Interior Design",
  "Commercial Interior Design",
  "Hospitality (Hotel/Resort)",
  "F&B (Cafe/Restaurant)",
  "Co-Working / Office",
  "Retail Space",
  "Corporate Office Fit-out",
  "Other",
];

interface FormData {
  name: string;
  company: string;
  city: string;
  projectType: string;
  unitsPerMonth: string;
  whatsapp: string;
}

export default function B2BPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    city: "",
    projectType: "",
    unitsPerMonth: "",
    whatsapp: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid =
    formData.name.trim() &&
    formData.company.trim() &&
    formData.city.trim() &&
    formData.projectType &&
    formData.whatsapp.trim();

  const getWhatsAppMessage = () => {
    return encodeURIComponent(
      `Hi Banaawat! I've submitted a B2B trade enquiry.\n\n*Name:* ${formData.name}\n*Company:* ${formData.company}\n*City:* ${formData.city}\n*Project Type:* ${formData.projectType}\n*Est. Units/Month:* ${formData.unitsPerMonth || "Not specified"}\n\nLooking forward to discussing trade pricing!`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Auto-open WhatsApp
      window.open(`https://wa.me/919999999999?text=${getWhatsAppMessage()}`, "_blank");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-brand-black pt-24">
      {/* Hero */}
      <div className="relative border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 noise opacity-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="px-6 md:px-10 py-16 md:py-24 max-w-[1600px] mx-auto relative z-10">
          <motion.p
            className="section-label mb-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ◼ B2B Trade Program
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              className="stencil-text text-[clamp(3rem,8vw,7rem)] text-brand-cream leading-none"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              BUILT FOR
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              className="stencil-text text-[clamp(3rem,8vw,7rem)] text-brand-orange leading-none"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              THE TRADE.
            </motion.h1>
          </div>
          <motion.p
            className="text-brand-cream/60 text-base md:text-lg mt-6 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Transparent volume pricing. Fast turnaround. One dedicated contact. We make it easy to spec art into every project.
          </motion.p>
        </div>
      </div>

      {/* Who it's for */}
      <section className="px-6 md:px-10 py-20 max-w-[1600px] mx-auto">
        <p className="section-label mb-8">— Who It's For</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border">
          {clientTypes.map((c, i) => (
            <motion.div
              key={c.title}
              className="bg-brand-black px-8 py-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="text-brand-orange text-2xl mb-4 block">{c.icon}</span>
              <h3 className="text-brand-cream font-bold text-lg uppercase tracking-tight mb-2">
                {c.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing table */}
      <section className="border-y border-brand-border bg-brand-surface px-6 md:px-10 py-20">
        <div className="max-w-[1600px] mx-auto">
          <p className="section-label mb-4">— Pricing Tiers</p>
          <h2 className="stencil-text text-[clamp(2rem,5vw,4rem)] text-brand-cream leading-none mb-12">
            TRANSPARENT.<br />
            <span className="text-brand-orange">ALWAYS.</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                className={`border p-6 flex flex-col relative ${
                  tier.highlight
                    ? "border-brand-orange bg-brand-orange/5"
                    : "border-brand-border bg-brand-card"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {tier.highlight && (
                  <div className="absolute -top-px left-6 right-6 h-0.5 bg-brand-orange" />
                )}
                {tier.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-brand-black text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                <div className="mb-4">
                  <p className="text-brand-muted text-[10px] font-bold uppercase tracking-widest mb-1">
                    {tier.range}
                  </p>
                  <h3 className={`font-bold text-sm uppercase tracking-tight leading-snug ${tier.highlight ? "text-brand-orange" : "text-brand-cream"}`}>
                    {tier.name}
                  </h3>
                </div>

                <div className="mb-6">
                  <p className="stencil-text text-3xl text-brand-cream">{tier.price}</p>
                  <p className="text-brand-muted text-[10px] uppercase tracking-wider mt-1">per piece</p>
                </div>

                <ul className="flex flex-col gap-2 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-brand-muted">
                      <span className="text-brand-orange mt-0.5 text-[10px]">◼</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <p className="text-brand-muted text-xs mt-6 text-center">
            All prices are per piece, excluding GST and delivery. Custom size surcharges may apply.{" "}
            <a href="#enquiry" className="text-brand-orange hover:underline">Contact us for a custom quote.</a>
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 md:px-10 py-20 max-w-[1600px] mx-auto">
        <p className="section-label mb-8">— What You Get</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              className="border border-brand-border bg-brand-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <h4 className="text-brand-cream font-bold text-base uppercase tracking-tight mb-2">
                {b.title}
              </h4>
              <p className="text-brand-muted text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enquiry form */}
      <section
        id="enquiry"
        className="border-t border-brand-border bg-brand-surface px-6 md:px-10 py-20"
      >
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <p className="section-label mb-4">— Get Started</p>
              <h2 className="stencil-text text-[clamp(2rem,5vw,4rem)] text-brand-cream leading-none mb-6">
                LET'S WORK<br />
                <span className="text-brand-orange">TOGETHER.</span>
              </h2>
              <p className="text-brand-cream/60 text-base leading-relaxed mb-8">
                Fill in the form and we'll reach out within 24 hours to discuss your project requirements, pricing tier, and next steps.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-brand-orange text-sm">◼</span>
                  <span className="text-brand-muted text-sm">Response within 24 hours</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-brand-orange text-sm">◼</span>
                  <span className="text-brand-muted text-sm">No commitment required</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-brand-orange text-sm">◼</span>
                  <span className="text-brand-muted text-sm">Free mood board on first order</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Priya Mehta"
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 px-4 py-3 text-sm outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      Company / Studio *
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      placeholder="Studio M Interior Design"
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 px-4 py-3 text-sm outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Mumbai, Delhi, Bangalore..."
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 px-4 py-3 text-sm outline-none transition-colors"
                      required
                    />
                  </div>

                  {/* Project type */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      Project Type *
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => handleChange("projectType", e.target.value)}
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream px-4 py-3 text-sm outline-none transition-colors appearance-none cursor-pointer"
                      required
                    >
                      <option value="" disabled>Select project type...</option>
                      {projectTypes.map((pt) => (
                        <option key={pt} value={pt}>{pt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Units */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      Estimated Units / Month
                    </label>
                    <input
                      type="number"
                      value={formData.unitsPerMonth}
                      onChange={(e) => handleChange("unitsPerMonth", e.target.value)}
                      placeholder="e.g. 10"
                      min="1"
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-brand-muted text-xs uppercase tracking-widest font-bold mb-2">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => handleChange("whatsapp", e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-brand-black border border-brand-border focus:border-brand-orange text-brand-cream placeholder-brand-muted/50 px-4 py-3 text-sm outline-none transition-colors"
                      required
                    />
                    <p className="text-brand-muted text-[10px] mt-1.5 uppercase tracking-widest">
                      We'll reach out on WhatsApp within 24 hours
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className={`py-4 font-bold text-sm uppercase tracking-[0.2em] transition-all duration-200 ${
                      !isFormValid || isSubmitting
                        ? "bg-brand-border text-brand-muted cursor-not-allowed"
                        : "bg-brand-orange text-brand-black hover:bg-brand-cream"
                    }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-3">
                        <span className="inline-block w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      "Submit Enquiry + Open WhatsApp →"
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-brand-orange bg-brand-orange/5 p-8 text-center"
                >
                  <div className="text-brand-orange text-4xl mb-4">✓</div>
                  <h3 className="stencil-text text-2xl text-brand-cream mb-3">
                    ENQUIRY RECEIVED.
                  </h3>
                  <p className="text-brand-cream/70 text-sm leading-relaxed mb-6">
                    WhatsApp should have opened with your pre-filled message. We'll get back to you within 24 hours.
                  </p>
                  <a
                    href={`https://wa.me/919999999999?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block btn-primary text-center"
                  >
                    Reopen WhatsApp →
                  </a>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
