import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Banaawat — Art That Hits Different",
  description:
    "Custom canvas art for commercial spaces. B2B-first. India-made. Abstract, Botanical, Mughal-Contemporary & Geometric collections.",
  keywords: "canvas art, B2B art, custom canvas, India art, interior design, commercial art",
  openGraph: {
    title: "Banaawat — Art That Hits Different",
    description: "Custom canvas art for commercial spaces. B2B-first. India-made.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-brand-black text-brand-cream antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
