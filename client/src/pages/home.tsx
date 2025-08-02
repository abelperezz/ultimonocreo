import { useLocation } from "wouter";
import StickyHeader from "@/components/sticky-header";
import HeroSection from "@/components/hero-section";
import TestimonialsCarousel from "@/components/testimonials-carousel";
import CategoriesSection from "@/components/categories-section";
import BenefitsSection from "@/components/benefits-section";
import PricingCTASection from "@/components/pricing-cta-section";
import TestimonialsSection from "@/components/testimonials-section";
import AnimatedRobotLogo from "@/components/animated-robot-logo";

export default function Home() {
  const [, navigate] = useLocation();

  const handleBuyNow = () => {
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <StickyHeader onBuyNow={handleBuyNow} />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Testimonials Carousel */}
      <TestimonialsCarousel />
      
      {/* Categories Section */}
      <CategoriesSection />
      
      {/* Benefits Section */}
      <BenefitsSection />
      
      {/* Main Pricing & CTA Section */}
      <PricingCTASection onBuyNow={handleBuyNow} />
      
      {/* Final Testimonials */}
      <TestimonialsSection />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <AnimatedRobotLogo />
            <span className="text-2xl font-bold">tucita.ia</span>
          </div>
          
          <p className="text-gray-400 mb-6">
            Automatizaciones IA para el futuro de tu negocio
          </p>
          
          <div className="flex justify-center space-x-6 text-gray-400 mb-6">
            <button 
              onClick={() => navigate("/terms")}
              className="hover:text-white transition-colors"
            >
              Términos
            </button>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a 
              href="mailto:tucita.ya.contacto@gmail.com"
              className="hover:text-white transition-colors"
            >
              Soporte
            </a>
          </div>
          
          <p className="text-gray-500 text-sm">
            © 2024 tucita.ia - Todos los derechos reservados
          </p>
          
          {/* Development link */}
          <div className="mt-4">
            <button 
              onClick={() => navigate("/test-email")}
              className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
            >
              Test Email (Dev)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}