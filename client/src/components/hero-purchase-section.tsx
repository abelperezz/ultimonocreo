import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Users, 
  Zap, 
  Shield, 
  CheckCircle,
  Rocket,
  Brain,
  Search,
  PenTool,
  ChartLine,
  Cog,
  TrendingUp,
  Star
} from "lucide-react";

interface HeroPurchaseSectionProps {
  onBuyNow: () => void;
}

export default function HeroPurchaseSection({ onBuyNow }: HeroPurchaseSectionProps) {
  const categories = [
    { icon: Brain, name: "IA & Automatización", count: "500+" },
    { icon: ChartLine, name: "Ventas & CRM", count: "400+" },
    { icon: Search, name: "Scraping & Datos", count: "350+" },
    { icon: PenTool, name: "Contenido & Marketing", count: "300+" },
    { icon: Cog, name: "Productividad", count: "250+" },
    { icon: Users, name: "Gestión de Equipos", count: "200+" }
  ];

  const benefits = [
    "Instalación inmediata en n8n",
    "Documentación completa",
    "Soporte técnico 6 meses",
    "Actualizaciones gratuitas",
    "Compatible todas las versiones"
  ];

  return (
    <section className="relative z-10 container mx-auto px-4 sm:px-6 py-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Purchase Card */}
        <motion.div 
          className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          
          {/* Urgent Badge - Mobile responsive positioning */}
          <div className="absolute -top-2 right-4 sm:right-8 lg:right-12 z-20">
            <Badge className="inline-flex items-center rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent hover:bg-primary/80 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 sm:text-sm font-bold animate-pulse shadow-lg text-[15px] pl-[12px] pr-[12px] pt-[13px] pb-[13px] mt-[13px] mb-[13px]">
              🔥 Solo hoy - Quedan 12 horas
            </Badge>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-12">
            
            {/* Left Column - Product Info */}
            <div className="space-y-6">
              
              {/* Title */}
              <div>
                <motion.h1 
                  className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Pack Completo de
                  <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    +2000 Automatizaciones IA
                  </span>
                </motion.h1>
                
                <motion.p 
                  className="text-xl text-gray-600 leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Workflows listos para n8n. Desde ventas y CRM hasta scraping y contenido IA.
                  <span className="block mt-2 font-semibold text-blue-600">
                    Ahorra meses de desarrollo y escala tu negocio hoy.
                  </span>
                </motion.p>
              </div>

              {/* Benefits */}
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </motion.div>

              {/* Categories Grid - Mobile Responsive */}
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-lg font-semibold text-gray-900">Categorías incluidas:</h3>
                
                {/* Desktop and Tablet - Grid Layout */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-3">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                      <category.icon className="w-5 h-5 text-blue-600" />
                      <div>
                        <div className="font-medium text-gray-900">{category.name}</div>
                        <div className="text-sm text-blue-600 font-medium">{category.count} workflows</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile - Compact Vertical Layout */}
                <div className="sm:hidden space-y-2">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                      <div className="flex items-center space-x-3">
                        <category.icon className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-gray-900 text-sm">{category.name}</span>
                      </div>
                      <span className="text-xs text-blue-600 font-semibold">{category.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Pricing & CTA */}
            <div className="lg:border-l lg:border-gray-200 lg:pl-8 flex items-center">
              <div className="w-full space-y-6">
                
                {/* Pricing */}
                <motion.div 
                  className="text-center lg:text-left"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-sm text-gray-500 mb-2">Precio normal:</div>
                  <div className="relative inline-block mb-4">
                    <span className="text-3xl font-bold text-gray-400 line-through">€35.99</span>
                    <div className="absolute -top-1 -right-2 text-red-500 text-xl font-black rotate-12">✗</div>
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-lg text-blue-600 font-semibold">Tu precio hoy:</span>
                  </div>
                  <div className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">€10</div>
                  
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-4 mb-6">
                    <div className="text-2xl font-bold text-green-700">Ahorras €25.99</div>
                    <div className="text-green-600">(72% de descuento)</div>
                  </div>
                </motion.div>

                {/* CTA Button */}
                <motion.div 
                  className="space-y-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button 
                    onClick={onBuyNow}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-6 px-8 rounded-xl text-xl shadow-lg transform transition-all duration-300 hover:scale-105"
                    size="lg"
                  >
                    <Rocket className="w-6 h-6 mr-3" />
                    ¡Accede por solo €10!
                  </Button>
                  
                  <div className="text-center text-sm text-gray-500 mb-4">
                    ✅ Pago seguro con Stripe • Entrega inmediata
                  </div>

                  {/* Real Reviews Section */}
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <div className="text-sm text-gray-700 font-medium mb-2">
                        "Súper útil, en minutos ya estaba generando clientes"
                      </div>
                      <div className="text-xs text-green-600 font-semibold">
                        ✅ Verificado | +1.200 reseñas reales
                      </div>
                    </div>
                  </div>
                </motion.div>



                {/* Urgency */}
                <motion.div 
                  className="flex items-center justify-center space-x-2 text-orange-600 font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <Clock className="w-5 h-5 animate-pulse" />
                  <span>+200 personas viendo esta oferta</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}