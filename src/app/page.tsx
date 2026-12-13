import ProofStrip from "@/components/sections/home/ProofStrip";
import FaqSection from "@/components/sections/home/FaqSection";
import HeroSection from "@/components/sections/home/HeroSection";
import AboutSection from "@/components/sections/home/AboutSection";
import SelectedWork from "@/components/sections/home/SelectedWork";
import FeaturedQuote from "@/components/sections/home/FeaturedQuote";
import ServicesSection from "@/components/sections/home/ServicesSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import JsonLd from "@/components/ui/JsonLd";

import { websiteSchema } from "@/lib/structuredData";
import { testimonialStrip } from "@/utils/content";

export default function Home() {
  const { featured, loop } = testimonialStrip();

  return (
    <>
      <JsonLd data={websiteSchema()} />
      <HeroSection />
      <ProofStrip />
      <SelectedWork />
      <FeaturedQuote testimonial={featured} />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection loop={loop} />
      <FaqSection />
    </>
  );
}
