import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Brain, Cog, Cpu, Zap, Bot, Rocket, Sparkles } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface Robot {
  id: number;
  x: number;
  y: number;
  icon: any;
  size: number;
  color: string;
  animationType: 'float' | 'orbit' | 'bounce';
}

export default function GalaxyBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [robots, setRobots] = useState<Robot[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 80; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1,
          duration: Math.random() * 4 + 2,
          delay: Math.random() * 5,
        });
      }
      setParticles(newParticles);
    };

    const generateRobots = () => {
      const robotIcons = [Brain, Cog, Cpu, Zap, Bot, Rocket, Sparkles];
      const colors = ['text-sky-blue', 'text-ocean-blue', 'text-navy-lighter', 'text-ice-blue'];
      const newRobots: Robot[] = [];
      
      for (let i = 0; i < 8; i++) {
        newRobots.push({
          id: i,
          x: Math.random() * 90 + 5, // Keep away from edges
          y: Math.random() * 90 + 5,
          icon: robotIcons[i % robotIcons.length],
          size: Math.random() * 16 + 8, // 8-24px
          color: colors[i % colors.length],
          animationType: ['float', 'orbit', 'bounce'][i % 3] as 'float' | 'orbit' | 'bounce'
        });
      }
      setRobots(newRobots);
    };

    generateParticles();
    generateRobots();
  }, []);

  const getAnimation = (robot: Robot) => {
    switch (robot.animationType) {
      case 'float':
        return {
          y: [0, -30, 0],
          x: [0, 15, 0],
          rotate: [0, 10, -10, 0],
        };
      case 'orbit':
        return {
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        };
      case 'bounce':
        return {
          y: [0, -20, 0, -10, 0],
          scale: [1, 1.1, 1, 1.05, 1],
        };
      default:
        return {};
    }
  };

  const getTransition = (robot: Robot, index: number) => {
    const baseDuration = robot.animationType === 'orbit' ? 8 : 6;
    return {
      duration: baseDuration + index * 0.5,
      delay: index * 0.8,
      repeat: Infinity,
      ease: robot.animationType === 'bounce' ? "easeInOut" : "linear",
    };
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Ocean gradient background with animation */}
      <div className="absolute inset-0 ocean-bg" />
      
      {/* Enhanced starfield */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.size > 2 ? 
              'linear-gradient(45deg, rgba(59, 130, 246, 0.8), rgba(147, 197, 253, 0.8))' : 
              'rgba(255, 255, 255, 0.9)'
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated robot/AI elements */}
      {robots.map((robot, index) => (
        <motion.div
          key={robot.id}
          className={`absolute opacity-20 ${robot.color}`}
          style={{
            left: `${robot.x}%`,
            top: `${robot.y}%`,
          }}
          animate={getAnimation(robot)}
          transition={getTransition(robot, index)}
        >
          <robot.icon style={{ width: robot.size, height: robot.size }} />
        </motion.div>
      ))}

      {/* Moving comets/meteors */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`comet-${i}`}
          className={`absolute w-3 h-3 rounded-full ${
            i === 0 ? 'bg-sky-blue' : i === 1 ? 'bg-ocean-blue' : 'bg-ice-blue'
          }`}
          style={{ 
            top: `${20 + i * 25}%`,
            opacity: 0.4 + i * 0.1
          }}
          animate={{
            x: ["-100px", "calc(100vw + 100px)"],
          }}
          transition={{
            duration: 15 + i * 5,
            delay: i * 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Floating energy orbs */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${25 + i * 20}%`,
            top: `${30 + i * 10}%`,
            width: '20px',
            height: '20px',
            background: i % 2 === 0 ? 
              'radial-gradient(circle, rgba(59, 130, 246, 0.4), transparent)' :
              'radial-gradient(circle, rgba(147, 197, 253, 0.4), transparent)',
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, -20, 0],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 8 + i * 2,
            delay: i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Ambient light effects with movement */}
      <motion.div 
        className="absolute w-96 h-96 bg-ocean-blue/15 rounded-full blur-3xl"
        style={{ top: '20%', left: '20%' }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute w-96 h-96 bg-sky-blue/15 rounded-full blur-3xl"
        style={{ bottom: '20%', right: '20%' }}
        animate={{
          x: [0, -40, 60, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.8, 1.3, 1],
        }}
        transition={{
          duration: 25,
          delay: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* New animated waves effect */}
      <motion.div 
        className="absolute w-full h-32 bg-gradient-to-r from-transparent via-sky-blue/10 to-transparent"
        style={{ top: '40%' }}
        animate={{
          x: ["-100%", "100%"],
          opacity: [0, 0.8, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute w-full h-24 bg-gradient-to-r from-transparent via-ice-blue/10 to-transparent"
        style={{ top: '60%' }}
        animate={{
          x: ["100%", "-100%"],
          opacity: [0, 0.6, 0],
        }}
        transition={{
          duration: 12,
          delay: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}