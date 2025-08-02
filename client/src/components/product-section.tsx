import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChartLine, 
  Users, 
  Search, 
  PenTool, 
  Rocket,
  CreditCard,
  CheckCircle,
  Star
} from "lucide-react";

interface ProductSectionProps {
  onBuyNow: () => void;
}

export default function ProductSection({ onBuyNow }: ProductSectionProps) {
  const features = [
    { icon: ChartLine, name: "Ventas", color: "text-sky-blue" },
    { icon: Users, name: "CRM", color: "text-ocean-blue" },
    { icon: Search, name: "Scraping", color: "text-sky-blue" },
    { icon: PenTool, name: "Contenido", color: "text-ocean-blue" },
  ];

  const benefits = [
    "Instalación inmediata en n8n",
    "Documentación completa incluida",
    "Soporte técnico por 6 meses",
    "Actualizaciones gratuitas",
    "Compatible con todas las versiones",
    "Plantillas personalizables"
  ];

  return (
    <section className="relative z-10 container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Static Product Card - No movement as requested */}
        <div className="product-section rounded-3xl p-8 md:p-12 text-center">
          
          {/* n8n Integration Badge */}
          <div className="flex justify-center items-center mb-8">
            <div className="bg-white rounded-xl px-6 py-3 flex items-center space-x-3 shadow-lg">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">n8n</span>
              </div>
              <span className="text-gray-800 font-semibold">Automatizaciones Certificadas</span>
            </div>
          </div>

          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 text-glow text-center">
            Paquete Completo de Automatizaciones
          </h3>

          {/* MOVED UP: Enhanced Pricing Section - FIRST THING USERS SEE */}
          <div className="relative bg-gradient-to-r from-navy-primary/40 to-ocean-blue/40 rounded-3xl p-8 mb-8 border-2 border-sky-blue/60 shadow-2xl backdrop-blur-sm">
            {/* Multiple glow layers */}
            <div className="absolute -inset-2 bg-gradient-to-r from-sky-blue/30 via-pure-white/20 to-ocean-blue/30 rounded-3xl blur-lg opacity-75 animate-pulse"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-navy-primary/50 to-ocean-blue/50 rounded-3xl"></div>
            
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-gradient-to-r from-sky-blue to-ocean-blue text-white px-8 py-4 text-2xl md:text-3xl font-black animate-bounce shadow-xl border-2 border-pure-white rounded-2xl">
                🔥 MEGA OFERTA 🔥
              </Badge>
            </div>
            
            <div className="relative z-10 text-center pt-4">
              <div className="text-2xl md:text-3xl text-ice-blue mb-3">Precio normal:</div>
              <div className="relative inline-block mb-4">
                <div className="text-4xl md:text-5xl font-bold text-navy-lighter opacity-75">
                  €35.99
                </div>
                {/* Large X to cross out the price */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl md:text-7xl font-black text-red-500 transform rotate-12 opacity-90">
                    ✗
                  </span>
                </div>
              </div>
              
              <div className="text-3xl md:text-4xl text-sky-blue font-bold mb-2 text-glow">
                TU PRECIO HOY:
              </div>
              <div className="text-7xl md:text-8xl font-black text-transparent bg-gradient-to-r from-pure-white via-sky-blue to-ocean-blue bg-clip-text animate-pulse mb-4 drop-shadow-2xl filter brightness-110">
                €10.00
              </div>
              
              <div className="bg-gradient-to-r from-sky-blue/30 to-ocean-blue/30 border-2 border-sky-blue/80 rounded-xl p-4 shadow-xl backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold text-pure-white text-glow">
                  ¡AHORRAS €25.99!
                </div>
                <div className="text-lg text-ice-blue">
                  (72% de descuento)
                </div>
              </div>
            </div>
            
            {/* Animated corner effects */}
            <div className="absolute top-4 left-4 w-3 h-3 bg-sky-blue rounded-full animate-ping"></div>
            <div className="absolute top-4 right-4 w-2 h-2 bg-pure-white rounded-full animate-pulse"></div>
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-ocean-blue rounded-full animate-bounce"></div>
            <div className="absolute bottom-4 right-4 w-3 h-3 bg-sky-blue rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
          </div>

          {/* SUPER PROMINENT PAYMENT BUTTON - RIGHT AFTER PRICING */}
          <div className="mb-8">
            <div className="relative inline-block">
              {/* Multiple glow layers for maximum impact */}
              <div className="absolute -inset-3 bg-gradient-to-r from-sky-blue via-pure-white to-ocean-blue rounded-full blur-lg opacity-75 animate-pulse"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-navy-primary/50 via-sky-blue/50 to-ocean-blue/50 rounded-full blur-md opacity-85 animate-pulse" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-blue/60 via-pure-white/40 to-ocean-blue/60 rounded-full blur-sm opacity-90 animate-pulse" style={{animationDelay: '1s'}}></div>
              
              <Button 
                onClick={onBuyNow}
                className="relative bg-gradient-to-r from-sky-blue via-ocean-blue to-navy-secondary text-white font-black py-8 px-20 rounded-full text-3xl hover:from-ocean-blue hover:via-navy-secondary hover:to-sky-blue transition-all duration-500 transform hover:scale-110 shadow-2xl border-4 border-pure-white backdrop-blur-sm"
                size="lg"
              >
                <Rocket className="w-10 h-10 mr-4 animate-bounce" />
                💳 COMPRAR AHORA - €10.00
                <span className="ml-3 bg-pure-white text-navy-primary px-4 py-2 rounded-full text-lg font-black animate-pulse shadow-lg">
                  ¡OFERTA!
                </span>
              </Button>
            </div>
            <div className="mt-6 text-sky-blue font-bold text-xl animate-pulse text-glow">
              ⏰ Oferta limitada - Solo quedan 48 horas
            </div>
            <div className="mt-2 text-ice-blue text-lg">
              🔥 +500 personas compraron hoy
            </div>
          </div>
          
          {/* EPIC 2000+ Automations Box with moving colors and rocket */}
          <div className="relative mb-8 overflow-hidden">
            {/* Animated rainbow border that moves around */}
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-cyan-500 via-green-500 via-yellow-500 to-red-500 rounded-3xl blur-sm opacity-75 animate-spin" style={{animationDuration: '8s'}}></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 via-purple-600 via-pink-500 to-red-500 rounded-3xl opacity-60 animate-pulse"></div>
            
            {/* Main container */}
            <div className="relative bg-gradient-to-br from-navy-primary/90 via-ocean-blue/80 to-navy-secondary/90 rounded-2xl p-8 border-4 border-transparent backdrop-blur-lg shadow-2xl">
              {/* Rocket animation above AUTOMATIZACIONES IA */}
              <div className="flex items-center justify-center mb-4">
                <div className="animate-bounce">
                  <Rocket className="w-12 h-12 md:w-16 md:h-16 text-yellow-400 drop-shadow-2xl animate-pulse" />
                </div>
                <div className="ml-3 text-3xl animate-bounce" style={{animationDelay: '0.2s'}}>🚀</div>
                <div className="ml-2 text-2xl animate-bounce" style={{animationDelay: '0.4s'}}>✨</div>
              </div>
              
              <div className="text-center relative z-10">
                {/* Massive +2000 with rainbow effect */}
                <div className="relative mb-4">
                  <div className="text-7xl md:text-8xl font-black text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 via-purple-500 via-blue-500 to-cyan-400 bg-clip-text animate-pulse drop-shadow-2xl mega-glow">
                    +2000
                  </div>
                  {/* Sparkle effects around the number */}
                  <div className="absolute -top-2 -left-2 text-yellow-400 text-3xl animate-ping">✨</div>
                  <div className="absolute -top-4 -right-4 text-pink-400 text-2xl animate-bounce">⭐</div>
                  <div className="absolute -bottom-2 left-1/4 text-cyan-400 text-xl animate-pulse">💫</div>
                  <div className="absolute -bottom-3 right-1/4 text-purple-400 text-2xl animate-ping" style={{animationDelay: '1s'}}>🌟</div>
                </div>
                
                <div className="text-3xl md:text-4xl font-black text-white mb-3">
                  AUTOMATIZACIONES IA
                </div>
                <div className="text-xl text-cyan-300 font-bold animate-pulse">
                  Listas para usar en n8n
                </div>
              </div>
              
              {/* Moving particles and effects */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
              <div className="absolute top-6 right-6 w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
              <div className="absolute bottom-4 left-6 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-6 right-4 w-3 h-3 bg-purple-400 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
              <div className="absolute top-1/2 left-2 w-1 h-1 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute top-1/3 right-2 w-1 h-1 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
              
              {/* Floating elements for more dynamism */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 animate-float">
                <div className="text-yellow-300 text-lg">⚡</div>
              </div>
              <div className="absolute bottom-8 left-1/4 animate-float" style={{animationDelay: '1s'}}>
                <div className="text-pink-300 text-sm">🔥</div>
              </div>
              <div className="absolute bottom-12 right-1/3 animate-float" style={{animationDelay: '2s'}}>
                <div className="text-cyan-300 text-base">💎</div>
              </div>
            </div>
          </div>
          


          {/* Main Features with enhanced effects */}
          <div className="relative bg-navy-secondary/70 rounded-2xl p-6 mb-8 border border-ocean-blue/50 backdrop-blur-sm shadow-2xl">
            {/* Background glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-ocean-blue/20 via-sky-blue/10 to-ocean-blue/20 rounded-2xl blur-sm opacity-60"></div>
            
            <div className="relative z-10">
              <div className="text-2xl md:text-3xl font-bold text-ice-blue mb-6 text-center text-glow">
                Categorías Incluidas:
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
                {features.map((feature, index) => (
                  <div 
                    key={feature.name}
                    className="relative flex flex-col items-center p-4 bg-navy-primary/60 rounded-xl border border-sky-blue/40 hover:border-sky-blue hover:bg-navy-primary/80 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-2xl backdrop-blur-sm"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    {/* Individual glow effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-blue/30 to-ocean-blue/30 rounded-xl blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative z-10">
                      <feature.icon className={`w-8 h-8 ${feature.color} mb-2 drop-shadow-lg`} />
                      <span className="font-semibold text-center">{feature.name}</span>
                    </div>
                    
                    {/* Corner sparkle */}
                    <div className="absolute top-1 right-1 w-1 h-1 bg-sky-blue rounded-full animate-pulse" style={{animationDelay: `${index * 0.3}s`}}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Benefits List with stunning effects */}
          <div className="relative bg-navy-primary/60 rounded-2xl p-6 mb-8 border border-ocean-blue/50 backdrop-blur-sm shadow-2xl">
            {/* Animated background */}
            <div className="absolute -inset-1 bg-gradient-to-r from-navy-primary/40 via-ocean-blue/20 to-navy-primary/40 rounded-2xl blur-sm opacity-60 animate-pulse"></div>
            
            <div className="relative z-10">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center justify-center text-glow">
                <Star className="w-6 h-6 text-yellow-400 mr-2 animate-spin" style={{animationDuration: '3s'}} />
                Incluye Todo lo Necesario
              </h4>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index} 
                    className="flex items-center text-ice-blue hover:text-white transition-all duration-300 p-2 rounded-lg hover:bg-sky-blue/10 hover:shadow-lg"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <CheckCircle className="w-5 h-5 text-sky-blue mr-3 flex-shrink-0 drop-shadow-lg" />
                    <span className="text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
              
              {/* Bonus Google Drive Section with enhanced effects */}
              <div className="relative mt-6 p-4 bg-gradient-to-r from-sky-blue/20 via-ocean-blue/20 to-navy-secondary/30 rounded-xl border-2 border-sky-blue/50 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-center mb-3">
                  <Badge className="bg-gradient-to-r from-sky-blue to-ocean-blue text-white px-4 py-2 shadow-lg border border-pure-white/30 animate-pulse">
                    🎁 BONUS INCLUIDO
                  </Badge>
                </div>
                <div className="text-center">
                  <p className="text-ice-blue text-sm">
                    <strong className="text-pure-white text-glow">Acceso a Google Drive:</strong> Carpeta privada con contenido extra y actualizaciones futuras
                  </p>
                </div>
                
                {/* Corner effects */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-sky-blue rounded-full animate-ping"></div>
                <div className="absolute bottom-2 left-2 w-1 h-1 bg-pure-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Payment Methods with enhanced styling */}
          <div className="flex justify-center items-center space-x-4 text-ice-blue mb-6 p-4 bg-navy-primary/30 rounded-xl border border-sky-blue/30 backdrop-blur-sm">
            <CreditCard className="w-6 h-6 text-sky-blue drop-shadow-lg" />
            <span className="text-sm font-medium">Visa • Mastercard • Stripe</span>
            <span className="text-sm">• Pagos seguros</span>
          </div>

          {/* Trust Indicators with enhanced effects */}
          <div className="mt-6 pt-6 border-t-2 border-ocean-blue/40 bg-gradient-to-r from-navy-primary/20 to-ocean-blue/20 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-ice-blue text-sm text-center font-medium">
              ✅ Garantía de 30 días | 🔒 Pago 100% seguro | 📧 Entrega inmediata
            </p>
          </div>

          {/* Customer Reviews Section */}
          <div className="mt-12 pt-8 border-t-2 border-sky-blue/30">
            <h4 className="text-3xl font-bold text-white mb-8 text-center text-glow">
              ⭐ Lo que dicen nuestros clientes
            </h4>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Review 1 */}
              <div className="bg-navy-primary/60 rounded-xl p-6 border border-sky-blue/40 backdrop-blur-sm shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-blue to-ocean-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                    M
                  </div>
                  <div className="ml-4">
                    <h5 className="text-white font-semibold">Miguel R.</h5>
                    <div className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</div>
                  </div>
                </div>
                <p className="text-ice-blue text-sm leading-relaxed">
                  "Increíble colección de automatizaciones. He automatizado todo mi proceso de ventas en 2 días. La documentación es perfecta y el soporte responde súper rápido."
                </p>
                <div className="text-xs text-navy-lighter mt-3">Hace 3 días</div>
              </div>

              {/* Review 2 */}
              <div className="bg-navy-primary/60 rounded-xl p-6 border border-sky-blue/40 backdrop-blur-sm shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-ocean-blue to-navy-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                    L
                  </div>
                  <div className="ml-4">
                    <h5 className="text-white font-semibold">Laura S.</h5>
                    <div className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</div>
                  </div>
                </div>
                <p className="text-ice-blue text-sm leading-relaxed">
                  "Valió totalmente la pena. Antes tardaba horas en tareas repetitivas, ahora todo es automático. Mi productividad se multiplicó por 10."
                </p>
                <div className="text-xs text-navy-lighter mt-3">Hace 1 semana</div>
              </div>

              {/* Review 3 */}
              <div className="bg-navy-primary/60 rounded-xl p-6 border border-sky-blue/40 backdrop-blur-sm shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-blue to-ocean-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                    C
                  </div>
                  <div className="ml-4">
                    <h5 className="text-white font-semibold">Carlos M.</h5>
                    <div className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</div>
                  </div>
                </div>
                <p className="text-ice-blue text-sm leading-relaxed">
                  "Excelente inversión. Las automatizaciones son profesionales y funcionan perfectamente. Mi agencia ahora puede manejar 3x más clientes sin contratar más personal."
                </p>
                <div className="text-xs text-navy-lighter mt-3">Hace 5 días</div>
              </div>

              {/* Review 4 */}
              <div className="bg-navy-primary/60 rounded-xl p-6 border border-sky-blue/40 backdrop-blur-sm shadow-xl">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-ocean-blue to-navy-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                    A
                  </div>
                  <div className="ml-4">
                    <h5 className="text-white font-semibold">Ana P.</h5>
                    <div className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</div>
                  </div>
                </div>
                <p className="text-ice-blue text-sm leading-relaxed">
                  "Por 10 euros es una locura todo lo que ofrece esto, vale mucho la pena y para el trabajo que lleva crear todo esto barato es. No puedo creer lo fácil que fue implementar todo."
                </p>
                <div className="text-xs text-navy-lighter mt-3">Hace 2 días</div>
              </div>
            </div>

            {/* Overall rating */}
            <div className="mt-8 text-center">
              <div className="bg-gradient-to-r from-sky-blue/20 to-ocean-blue/20 rounded-xl p-6 border border-sky-blue/50 backdrop-blur-sm inline-block">
                <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
                <div className="text-yellow-400 text-xl mb-2">⭐⭐⭐⭐⭐</div>
                <div className="text-ice-blue text-sm">Basado en +1,247 reseñas verificadas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}