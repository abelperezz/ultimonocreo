import { motion } from "framer-motion";
import { CheckCircle, Star } from "lucide-react";

export default function HeroSection() {
  const benefits = [
    "Instalación inmediata en n8n",
    "Documentación completa",
    "Soporte 6 meses",
    "Compatible con todas las versiones"
  ];

  return (
    <section className="pt-32 pb-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Main Title */}
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Pack Completo con
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              +2000 Automatizaciones IA
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Workflows listos para n8n. Desde ventas y CRM hasta scraping y contenido IA.
            <span className="block mt-2 text-blue-600 font-semibold">
              Ahorra tiempo y escala tu negocio hoy.
            </span>
          </motion.p>

          {/* Benefits Checklist */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3 justify-center sm:justify-start">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </div>
            ))}
          </motion.div>

          {/* Reviews Section with Trust Badges */}
          <motion.div 
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg max-w-lg mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
              <span className="text-gray-900 font-bold ml-2">4.9/5</span>
            </div>
            <div className="text-lg font-semibold text-gray-900 mb-3">
              +1.200 reseñas verificadas
            </div>
            
            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
              <div className="flex items-center space-x-1">
                <span>🔐</span>
                <span>Pago seguro Stripe</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>✅</span>
                <span>Entrega inmediata</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🔄</span>
                <span>Actualizaciones incluidas</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🧠</span>
                <span>Contenido probado IA</span>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 mt-3">
              Miles de usuarios confían en nosotros
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}