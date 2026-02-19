import Hero from "@/components/home/Hero";
import MarqueeBand from "@/components/home/MarqueeBand";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import AITeaser from "@/components/home/AITeaser";
import SocialProof from "@/components/home/SocialProof";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <FeaturedCollections />
      <AITeaser />
      <SocialProof />
    </>
  );
}
