export default function MarqueeBand() {
  const items = [
    "Abstract Art",
    "◼",
    "Botanical Prints",
    "◼",
    "Mughal-Contemporary",
    "◼",
    "Geometric Art",
    "◼",
    "Custom Canvas",
    "◼",
    "B2B Trade",
    "◼",
    "India-Made",
    "◼",
    "7-Day Delivery",
    "◼",
  ];

  return (
    <div className="bg-brand-orange py-3 overflow-hidden border-y-0">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-brand-black text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap px-4"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
