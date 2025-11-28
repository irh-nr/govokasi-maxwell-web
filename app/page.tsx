"use client";
import Navbar from "@/components/navbar";
import HeroCarousel from "@/components/hero-carousel";
import CoachesSection from "@/components/coaches-section";
import ProgramsSection from "@/components/programs-section";
import JourneySection from "@/components/journey-section";
import TestimonialsSection from "@/components/testimonials-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroCarousel />
      <CoachesSection />
      <ProgramsSection />
      <JourneySection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
