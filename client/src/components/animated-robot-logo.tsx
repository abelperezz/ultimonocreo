import { motion } from "framer-motion";
import { useState } from "react";

export default function AnimatedRobotLogo() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative w-10 h-10 cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md"
      >
        {/* Robot Head */}
        <motion.rect
          x="8"
          y="10"
          width="24"
          height="20"
          rx="4"
          fill="url(#robotGradient)"
          animate={isHovered ? { rotateZ: [0, -2, 2, 0] } : {}}
          transition={{ duration: 0.6 }}
        />
        
        {/* Robot Antenna */}
        <motion.line
          x1="20"
          y1="10"
          x2="20"
          y2="6"
          stroke="url(#antennaGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          animate={isHovered ? { scaleY: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5 }}
        />
        
        {/* Antenna Tip */}
        <motion.circle
          cx="20"
          cy="5"
          r="2"
          fill="url(#tipGradient)"
          animate={isHovered ? { 
            scale: [1, 1.3, 1],
            opacity: [1, 0.7, 1]
          } : {
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ 
            duration: isHovered ? 0.5 : 2,
            repeat: isHovered ? 1 : Infinity,
            repeatType: "reverse"
          }}
        />
        
        {/* Left Eye */}
        <motion.circle
          cx="15"
          cy="18"
          r="2.5"
          fill="url(#eyeGradient)"
          animate={isHovered ? {
            scaleX: [1, 0.3, 1],
            scaleY: [1, 1.2, 1]
          } : {
            opacity: [1, 0.7, 1]
          }}
          transition={{ 
            duration: isHovered ? 0.3 : 3,
            repeat: isHovered ? 1 : Infinity,
            repeatType: "reverse"
          }}
        />
        
        {/* Right Eye */}
        <motion.circle
          cx="25"
          cy="18"
          r="2.5"
          fill="url(#eyeGradient)"
          animate={isHovered ? {
            scaleX: [1, 0.3, 1],
            scaleY: [1, 1.2, 1]
          } : {
            opacity: [1, 0.7, 1]
          }}
          transition={{ 
            duration: isHovered ? 0.3 : 3,
            repeat: isHovered ? 1 : Infinity,
            repeatType: "reverse",
            delay: isHovered ? 0.1 : 0.5
          }}
        />
        
        {/* Mouth */}
        <motion.path
          d="M 16 24 Q 20 27 24 24"
          stroke="url(#mouthGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          animate={isHovered ? {
            d: ["M 16 24 Q 20 27 24 24", "M 16 25 Q 20 22 24 25", "M 16 24 Q 20 27 24 24"]
          } : {}}
          transition={{ duration: 0.8 }}
        />
        
        {/* Body */}
        <motion.rect
          x="12"
          y="30"
          width="16"
          height="8"
          rx="2"
          fill="url(#bodyGradient)"
          animate={isHovered ? { y: [30, 28, 30] } : {}}
          transition={{ duration: 0.6 }}
        />
        
        {/* Body Details */}
        <motion.circle
          cx="17"
          cy="34"
          r="1"
          fill="url(#detailGradient)"
          animate={isHovered ? { 
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7]
          } : {}}
          transition={{ duration: 0.5 }}
        />
        <motion.circle
          cx="23"
          cy="34"
          r="1"
          fill="url(#detailGradient)"
          animate={isHovered ? { 
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7]
          } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          
          <linearGradient id="antennaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
          
          <radialGradient id="tipGradient">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#FACC15" />
          </radialGradient>
          
          <radialGradient id="eyeGradient">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E5E7EB" />
          </radialGradient>
          
          <linearGradient id="mouthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6B7280" />
            <stop offset="100%" stopColor="#4B5563" />
          </linearGradient>
          
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          
          <radialGradient id="detailGradient">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#10B981" />
          </radialGradient>
        </defs>
      </svg>
      
      {/* Glow Effect on Hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-400/30 to-purple-400/30 blur-md"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1.2 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
}