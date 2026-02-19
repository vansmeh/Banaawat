import Link from "next/link";

const footerLinks = {
  Navigate: [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: "AI Art Maker", href: "/ai-art-maker" },
    { label: "B2B Trade", href: "/b2b" },
    { label: "About", href: "/about" },
  ],
  "Get In Touch": [
    { label: "WhatsApp Us", href: "https://wa.me/919999999999?text=Hi%2C+I%27m+interested+in+Banaawat+art" },
    { label: "Instagram", href: "https://instagram.com/banaawat" },
    { label: "B2B Enquiry", href: "/b2b" },
    { label: "hello@banaawat.in", href: "mailto:hello@banaawat.in" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-brand-border mt-0">
      {/* Top bar */}
      <div className="border-b border-brand-border px-6 md:px-10 py-6">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-brand-orange text-xs font-bold uppercase tracking-[0.3em]">
            India-Made. Studio-Crafted. Shipped Fast.
          </p>
          <a
            href="https://wa.me/919999999999?text=Hi%2C+I%27m+interested+in+Banaawat+art"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs"
          >
            WhatsApp Studio →
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="px-6 md:px-10 py-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex flex-col leading-none mb-6">
              <span className="text-brand-cream font-bold text-3xl uppercase tracking-[-0.02em]">
                BANAAWAT
              </span>
              <span className="text-brand-orange text-xs font-medium uppercase tracking-[0.25em] mt-1">
                Canvas Art Studio
              </span>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
              Custom canvas art for commercial spaces. We work with interior designers, architects, cafes, and hotels across India.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com/banaawat"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-muted hover:text-brand-orange transition-colors text-sm font-medium uppercase tracking-wider"
              >
                Instagram
              </a>
              <span className="text-brand-border">|</span>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-muted hover:text-brand-orange transition-colors text-sm font-medium uppercase tracking-wider"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-brand-cream text-xs font-bold uppercase tracking-[0.2em] mb-5">
                {heading}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-brand-muted hover:text-brand-cream text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-brand-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-brand-muted text-xs">
            © {new Date().getFullYear()} Banaawat. All rights reserved. Made in India.
          </p>
          <p className="text-brand-muted text-xs">
            Art that belongs on walls, not in warehouses.
          </p>
        </div>
      </div>
    </footer>
  );
}
