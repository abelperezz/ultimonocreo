import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import AnimatedRobotLogo from "@/components/animated-robot-logo";

interface StickyHeaderProps {
  onBuyNow: () => void;
}

export default function StickyHeader({ onBuyNow }: StickyHeaderProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 24,
    seconds: 56
  });

  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    // Track visits and reset timer for frequent visitors
    const visits = parseInt(localStorage.getItem('tucita_visits') || '0') + 1;
    localStorage.setItem('tucita_visits', visits.toString());
    setVisitCount(visits);

    // Reset timer every 3+ visits to create fresh urgency
    if (visits >= 3 && visits % 2 === 0) {
      setTimeLeft({
        hours: Math.floor(Math.random() * 12) + 8, // 8-19 hours
        minutes: Math.floor(Math.random() * 60),
        seconds: Math.floor(Math.random() * 60)
      });
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset with random time to maintain urgency
          hours = Math.floor(Math.random() * 12) + 6; // 6-17 hours
          minutes = Math.floor(Math.random() * 60);
          seconds = Math.floor(Math.random() * 60);
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <AnimatedRobotLogo />
            <span className="text-xl font-bold text-gray-900">tucita.ia</span>
          </div>

          {/* Compact Countdown Timer */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg px-4 py-2 shadow-md">
              <div className="flex items-center space-x-3 text-white">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Expira en:</span>
                <div className="flex items-center space-x-1 font-mono text-sm font-bold">
                  <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="animate-pulse">:</span>
                  <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="animate-pulse">:</span>
                  <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button with Trust Indicator */}
          <div className="flex flex-col items-end space-y-1">
            <Button
              onClick={onBuyNow}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-6 py-2 rounded-lg text-sm shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              Comprar ahora
            </Button>
            <div className="hidden lg:flex items-center space-x-1 text-xs text-gray-500">
              <span>🔐</span>
              <span>Pago seguro</span>
            </div>
          </div>
        </div>

        {/* Compact Mobile Countdown Banner */}
        <div className="md:hidden mt-2">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg mx-4 px-3 py-2 shadow-md">
            <div className="flex items-center justify-center space-x-2 text-white">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Expira en:</span>
              <div className="flex items-center space-x-1 font-mono text-sm font-bold">
                <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="animate-pulse">:</span>
                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="animate-pulse">:</span>
                <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}