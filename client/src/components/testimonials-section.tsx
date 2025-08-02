import { motion } from "framer-motion";
import { Star, MessageCircle, Shield, Zap } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "Me ahorró semanas de trabajo. ¡Top!",
      author: "Carlos M.",
      verified: true
    },
    {
      text: "Más de 2.000 workflows, ¡una locura por este precio!",
      author: "Ana R.",
      verified: true
    },
    {
      text: "Soporte real, incluso me ayudaron a personalizarlo.",
      author: "Miguel S.",
      verified: true
    }
  ];

  return (
    <section className="relative z-10 container mx-auto px-4 sm:px-6 py-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center space-x-3 mb-6">
            <MessageCircle className="w-8 h-8 text-blue-600" />
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Lo que dicen nuestros clientes
            </h3>
          </div>
        </motion.div>

        {/* Testimonials Grid - Mobile Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
            >
              {/* Stars */}
              <div className="flex items-center justify-center space-x-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 text-center font-medium mb-4 leading-relaxed">
                "{testimonial.text}"
              </blockquote>

              {/* Author */}
              <div className="text-center">
                <div className="text-sm text-gray-600 font-semibold">
                  {testimonial.author}
                </div>
                {testimonial.verified && (
                  <div className="text-xs text-green-600 font-medium mt-1">
                    ✅ Cliente verificado
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats and Trust Signals */}
        <motion.div 
          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200/50 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-center">
            
            {/* Reviews Count */}
            <div className="flex items-center justify-center space-x-3">
              <div className="flex space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <div>
                <div className="font-bold text-2xl text-gray-900">1.200</div>
                <div className="text-sm text-gray-600">reseñas verificadas</div>
              </div>
            </div>

            {/* Security */}
            <div className="flex items-center justify-center space-x-3">
              <Shield className="w-8 h-8 text-green-600" />
              <div>
                <div className="font-bold text-lg text-gray-900">Entrega inmediata</div>
                <div className="text-sm text-gray-600">y segura</div>
              </div>
            </div>

            {/* Speed */}
            <div className="flex items-center justify-center space-x-3">
              <Zap className="w-8 h-8 text-blue-600" />
              <div>
                <div className="font-bold text-lg text-gray-900">Activación</div>
                <div className="text-sm text-gray-600">en 2 minutos</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}