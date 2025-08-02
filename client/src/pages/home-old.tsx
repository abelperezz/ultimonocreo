import { motion } from "framer-motion";
import { useLocation } from "wouter";
import GalaxyBackground from "@/components/galaxy-background";
import AnimatedLogo from "@/components/animated-logo";
import ProductSection from "@/components/product-section";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Cog, 
  Zap, 
  Shield, 
  Headphones,
  Rocket,
  ChartLine,
  Users,
  Search,
  PenTool
} from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();

  const handleBuyNow = () => {
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <GalaxyBackground />
      
      {/* Header */}
      <header className="relative z-10 container mx-auto px-6 py-8">
        <div className="flex justify-center">
          <AnimatedLogo />
        </div>
      </header>

      {/* INSTANT PURCHASE SECTION - FIRST THING USERS SEE */}
      <section className="relative z-10 container mx-auto px-6 py-4">
        <div className="max-w-2xl mx-auto text-center">

          
          {/* Quick Price Display */}
          <div className="bg-gradient-to-r from-navy-primary/40 to-ocean-blue/40 rounded-3xl p-6 mb-6 border-2 border-sky-blue/60 shadow-2xl backdrop-blur-sm">
            <div className="relative inline-block mb-4">
              <div className="text-3xl md:text-4xl font-bold text-navy-lighter opacity-75">
                €35.99
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl md:text-6xl font-black text-red-500 transform rotate-12 opacity-90">
                  ✗
                </span>
              </div>
            </div>
            
            <div className="text-6xl md:text-7xl font-black text-transparent bg-gradient-to-r from-pure-white via-sky-blue to-ocean-blue bg-clip-text animate-pulse mb-4 drop-shadow-2xl">
              €10.00
            </div>
            


            {/* IMMEDIATE BUY BUTTON */}
            <div className="relative inline-block">
              <div className="absolute -inset-3 bg-gradient-to-r from-sky-blue via-pure-white to-ocean-blue rounded-full blur-lg opacity-75 animate-pulse"></div>
              
              <Button 
                onClick={handleBuyNow}
                className="relative bg-gradient-to-r from-sky-blue via-ocean-blue to-navy-secondary text-white font-black py-6 px-16 rounded-full text-2xl md:text-3xl hover:from-ocean-blue hover:via-navy-secondary hover:to-sky-blue transition-all duration-500 transform hover:scale-110 shadow-2xl border-4 border-pure-white backdrop-blur-sm"
                size="lg"
              >
                <Rocket className="w-8 h-8 mr-4 animate-bounce" />
                💳 COMPRAR AHORA
              </Button>
            </div>
            
            <div className="mt-4 text-sky-blue font-bold text-lg animate-pulse text-glow">
              ⏰ Solo quedan 48 horas
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section - Simplified */}
      <section className="relative z-10 container mx-auto px-6 py-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            <span className="text-glow">+2000 Automatizaciones IA</span>
            <br />
            <span className="text-sky-blue font-extrabold text-glow-white">Listas para n8n</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed">
            Asistentes IA listos para usar: ventas, CRM, scraping, contenido y más.
            <br />
            <span className="text-sky-blue font-bold">Ahorra tiempo y escala fácil.</span>
          </p>
          
          <div className="flex justify-center space-x-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">2000+</div>
              <div className="text-gray-300">Workflows</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">€10</div>
              <div className="text-gray-300">Precio Total</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">6 meses</div>
              <div className="text-gray-300">Soporte</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Product Section */}
      <ProductSection onBuyNow={handleBuyNow} />

      {/* Enhanced Stats Section */}
      <section className="relative z-10 container mx-auto px-6 py-12">
        <motion.div 
          className="max-w-5xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-navy-primary/60 to-ocean-blue/60 rounded-3xl p-8 border border-sky-blue/40 animate-wave-float">
            <h3 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 text-glow">
              🚀 Lo que incluye tu compra
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <motion.div 
                className="bg-navy-secondary/70 rounded-2xl p-6 border border-ice-blue/30 backdrop-blur-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.3)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-yellow-400 mb-2">2000+</div>
                <div className="text-white text-lg">Automatizaciones n8n</div>
                <div className="text-ice-blue text-sm">Listas para usar</div>
              </motion.div>
              
              <motion.div 
                className="bg-navy-secondary/70 rounded-2xl p-6 border border-ice-blue/30 backdrop-blur-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.3)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-green-400 mb-2">6</div>
                <div className="text-white text-lg">Meses de Soporte</div>
                <div className="text-ice-blue text-sm">Incluido gratis</div>
              </motion.div>
              
              <motion.div 
                className="bg-navy-secondary/70 rounded-2xl p-6 border border-ice-blue/30 backdrop-blur-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.3)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-sky-blue mb-2">72%</div>
                <div className="text-white text-lg">Descuento</div>
                <div className="text-ice-blue text-sm">Solo por tiempo limitado</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <motion.h3 
            className="text-3xl md:text-4xl font-bold text-white text-center mb-12 text-glow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            ¿Por qué elegir tucita.ia?
          </motion.h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Instalación Inmediata",
                description: "Recibe las automatizaciones al instante y comienza a usarlas en minutos."
              },
              {
                icon: Shield,
                title: "Probado y Funcional", 
                description: "Todas las automatizaciones han sido probadas y están listas para producción."
              },
              {
                icon: Headphones,
                title: "Soporte Incluido",
                description: "Obtén ayuda completa para implementar y personalizar tus automatizaciones."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-navy-secondary/50 rounded-2xl p-6 border border-ocean-blue/40 text-center hover:border-sky-blue transition-all duration-300 backdrop-blur-sm"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(147, 197, 253, 0.3)" }}
              >
                <feature.icon className="w-12 h-12 text-sky-blue mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-ice-blue">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-6 py-12 text-center">
        <div className="border-t border-ocean-blue/50 pt-8">
          <p className="text-ice-blue mb-4">
            © 2024 tucita.ia - Automatizaciones IA para el futuro
          </p>
          <div className="flex justify-center space-x-6 text-navy-lighter mb-4">
            <a href="#" className="hover:text-sky-blue transition-colors">Términos</a>
            <a href="#" className="hover:text-sky-blue transition-colors">Privacidad</a>
            <a href="#" className="hover:text-sky-blue transition-colors">Soporte</a>
          </div>
          {/* Development link to test email functionality */}
          <div className="mt-4">
            <button 
              onClick={() => navigate("/test-email")}
              className="text-xs text-navy-light hover:text-sky-blue transition-colors"
            >
              Probar Sistema de Email (Dev)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
