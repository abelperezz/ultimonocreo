import { motion } from "framer-motion";
import { Sparkles, Zap, Bot } from "lucide-react";

export default function AnimatedLogo() {
  return (
    <div className="text-center relative">
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-ocean-blue/20 to-sky-blue/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute -top-8 -left-8"
        animate={{
          rotate: [0, 360],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Sparkles className="w-6 h-6 text-sky-blue opacity-60" />
      </motion.div>

      <motion.div
        className="absolute -top-6 -right-6"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 15, -15, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Zap className="w-5 h-5 text-ocean-blue opacity-70" />
      </motion.div>

      <motion.div
        className="absolute -bottom-4 left-4"
        animate={{
          x: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Bot className="w-7 h-7 text-sky-blue opacity-50" />
      </motion.div>

      {/* Main logo text */}
      <motion.h1 
        className="text-6xl md:text-8xl font-bold text-white text-glow mb-2 tracking-wider relative z-10"
        initial={{ opacity: 0, scale: 0.5, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          duration: 1.5, 
          ease: "easeOut",
          type: "spring",
          stiffness: 100
        }}
      >
        <motion.span 
          className="text-navy-primary relative inline-block"
          animate={{ 
            textShadow: [
              "0 0 10px rgba(21, 94, 171, 0.8), 0 0 20px rgba(21, 94, 171, 0.5)",
              "0 0 20px rgba(21, 94, 171, 1), 0 0 40px rgba(21, 94, 171, 0.7)",
              "0 0 10px rgba(21, 94, 171, 0.8), 0 0 20px rgba(21, 94, 171, 0.5)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ 
            scale: 1.05,
            transition: { duration: 0.2 }
          }}
        >
          tucita
          {/* Subtle particle effect on text */}
          <motion.div
            className="absolute -top-2 left-1/2 w-1 h-1 bg-sky-blue rounded-full"
            animate={{
              y: [0, -20],
              x: [0, Math.random() * 20 - 10],
              opacity: [1, 0],
              scale: [1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        </motion.span>
        
        <motion.span 
          className="text-sky-blue relative inline-block"
          animate={{ 
            textShadow: [
              "0 0 10px rgba(147, 197, 253, 0.8), 0 0 20px rgba(147, 197, 253, 0.5)",
              "0 0 20px rgba(147, 197, 253, 1), 0 0 40px rgba(147, 197, 253, 0.7)",
              "0 0 10px rgba(147, 197, 253, 0.8), 0 0 20px rgba(147, 197, 253, 0.5)"
            ]
          }}
          transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ 
            scale: 1.05,
            transition: { duration: 0.2 }
          }}
        >
          .ia
          {/* AI connection lines */}
          <motion.div
            className="absolute top-1/2 -right-8 w-6 h-0.5 bg-gradient-to-r from-sky-blue to-transparent"
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: 2,
            }}
          />
        </motion.span>
      </motion.h1>
      
      {/* Enhanced underline with animation */}
      <motion.div 
        className="relative mx-auto"
        style={{ height: '8px', width: '200px' }}
      >
        <motion.div 
          className="absolute top-0 left-0 h-2 bg-gradient-to-r from-navy-primary via-ocean-blue to-sky-blue rounded-full"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '100%', opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          style={{
            boxShadow: "0 0 20px rgba(21, 94, 171, 0.8), 0 0 40px rgba(59, 130, 246, 0.5)"
          }}
        />
        
        {/* Moving light effect on underline */}
        <motion.div
          className="absolute top-0 h-2 w-8 bg-white rounded-full opacity-60"
          animate={{
            x: [0, 192], // 200px - 8px
          }}
          transition={{
            duration: 3,
            delay: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Subtitle with typing effect */}
      <motion.p
        className="text-lg md:text-xl text-gray-300 mt-4 font-light tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <motion.span
          initial={{ width: 0 }}
          animate={{ width: "auto" }}
          transition={{ duration: 2, delay: 3 }}
          className="inline-block overflow-hidden whitespace-nowrap"
        >
          Automatizaciones Inteligentes del Futuro
        </motion.span>
        <motion.span
          className="inline-block w-0.5 h-5 bg-sky-blue ml-1"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </motion.p>
    </div>
  );
}