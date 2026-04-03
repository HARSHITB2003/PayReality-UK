import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  accentColor?: string; // e.g., 'cyan', 'magenta', 'lime', 'amber', 'violet'
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, accentColor = 'cyan', className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    setMousePos({ x: mouseX, y: mouseY });
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const glowColors: Record<string, string> = {
    cyan: 'rgba(0, 240, 255, 0.15)',
    magenta: 'rgba(255, 0, 110, 0.15)',
    lime: 'rgba(57, 255, 20, 0.15)',
    amber: 'rgba(255, 184, 0, 0.15)',
    violet: 'rgba(139, 92, 246, 0.15)',
  };

  return (
    <div 
      className={`perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative bg-onyx border rounded-2xl p-6 transition-all duration-300 ${
          isHovered ? `border-neon-${accentColor}/50 shadow-neon-${accentColor}-subtle` : 'border-white/10 shadow-none'
        }`}
      >
        {/* Pulsing dot */}
        <div className={`absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-neon-${accentColor} ${isHovered ? 'animate-pulse' : 'opacity-40'}`} />
        
        {/* Dynamic Light Source */}
        <div
          style={{
            background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.08) 0%, transparent 70%)`,
          }}
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Content */}
        <div style={{ transform: "translateZ(20px)" }} className="relative z-10">
          {children}
        </div>

        {/* Subtle Inner Glow */}
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{ 
            boxShadow: isHovered ? `inset 0 0 30px ${glowColors[accentColor]}` : 'none',
            opacity: isHovered ? 1 : 0
          }}
        />
      </motion.div>
    </div>
  );
};

export default TiltCard;
