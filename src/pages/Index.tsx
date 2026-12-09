import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import BeforeAfterSection from "@/components/BeforeAndAfterSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import MobileQuoteBar from "@/components/MobileQuoteBar";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesGrid />
          <BeforeAfterSection />
          <ProcessSection />
          <TestimonialsSection />
          <LeadForm />
        </main>
        <Footer />
        <MobileQuoteBar />
      </div>
    </MotionConfig>
  );
};

export default Index;
