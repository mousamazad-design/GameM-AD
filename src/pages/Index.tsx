import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesSection from "@/components/ServicesSection";
import SportsSection from "@/components/SportsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navbar />
      <HeroSection />
      <TestimonialsSection />
      <ServicesSection />
      <SportsSection />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection />
      <BookingSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
