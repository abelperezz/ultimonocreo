import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rocket, Clock, Shield, Zap, Users, Lock } from "lucide-react";

interface PricingCTASectionProps {
  onBuyNow: () => void;
}

export default function PricingCTASection({ onBuyNow }: PricingCTASectionProps) {
  const [viewersCount, setViewersCount] = useState(186);
  const [reviewsCount, setReviewsCount] = useState(1150);

  // Animate counters
  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        return Math.max(180, Math.min(220, prev + change));
      });
    }, 5000);

    const reviewInterval = setInterval(() => {
      setReviewsCount(prev => prev + 1);
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(reviewInterval);
    };
  }, []);

  const trustBadges = [
    { icon: Lock, text: "🔐 Pago seguro con Stripe" },
    { icon: Zap, text: "✅ Entrega inmediata" },
    { icon: Shield, text: "🔄 Actualizaciones incluidas" },
    { icon: Rocket, text: "🧠 Contenido probado por IA" }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Urgency Banner */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 text-lg font-bold animate-pulse shadow-xl">
              🔥 MEGA OFERTA - Solo hoy: €10 (antes €35,99)
            </Badge>
          </motion.div>

          {/* Main Pricing */}
          <motion.div 
            className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Accede a todo por solo
            </h2>

            {/* Price Display */}
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="text-2xl text-gray-400 line-through">€35.99</div>
                <div className="text-6xl md:text-7xl font-black text-gray-900">€10</div>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-4 max-w-md mx-auto">
                <div className="text-2xl font-bold text-green-700">¡Ahorras €25.99!</div>
                <div className="text-green-600 font-semibold">(72% de descuento)</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-4 mb-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={onBuyNow}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 text-white font-bold py-6 px-12 rounded-2xl text-xl shadow-2xl transform transition-all duration-300 relative overflow-hidden"
                  size="lg"
                >
                  {/* Button Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  <Rocket className="w-6 h-6 mr-3 animate-bounce" />
                  🚀 Automatiza tu negocio por €10
                </Button>
              </motion.div>
              
              <p className="text-gray-600 text-sm">
                ✅ Acceso inmediato • Sin suscripciones • Pago único
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center space-y-2 p-3 bg-gray-50 rounded-lg border"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <badge.icon className="w-5 h-5 text-blue-600" />
                  <span className="text-xs text-gray-700 font-medium text-center">
                    {badge.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Live Stats */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-center space-x-2 text-white">
                <Users className="w-5 h-5 animate-pulse" />
                <span className="font-bold">+{viewersCount} personas viendo esta oferta</span>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-center space-x-2 text-white">
                <Clock className="w-5 h-5 animate-pulse" />
                <span className="font-bold">+{reviewsCount} reseñas verificadas</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}