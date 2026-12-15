import { HeroSection } from "@/components/sections/HeroSection";
import { VerticalsSection } from "@/components/sections/VerticalsSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { NfcShowcaseSection } from "@/components/sections/NfcShowcaseSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VerticalsSection />
      <ArchitectureSection />
      <NfcShowcaseSection />
      <CtaSection />
    </>
  );
}