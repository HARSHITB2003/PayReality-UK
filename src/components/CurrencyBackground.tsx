import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CurrencyBackground: React.FC = () => {
  const { scrollY } = useScroll();

  const symbols = useMemo(() => {
    const colors = ['#00F0FF', '#FF006E', '#39FF14', '#FFB800', '#8B5CF6'];
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      size: Math.random() * (48 - 16) + 16,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      color: colors[i % colors.length],
      duration: Math.random() * (60 - 20) + 20,
      opacity: Math.random() * (0.08 - 0.03) + 0.03,
      parallaxSpeed: Math.random() * 0.5 + 0.1,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-abyss">
      {/* Subtle Grid Background */}
      <div 
        className="absolute inset-0" 
        style={{ 
          backgroundImage: `radial-gradient(circle at center, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }}
      />
      
      {symbols.map((symbol) => (
        <Symbol key={symbol.id} symbol={symbol} scrollY={scrollY} />
      ))}
    </div>
  );
};

const Symbol: React.FC<{ symbol: any; scrollY: any }> = ({ symbol, scrollY }) => {
  const yOffset = useTransform(scrollY, [0, 5000], [0, -5000 * symbol.parallaxSpeed]);

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: symbol.top,
        left: symbol.left,
        fontSize: symbol.size,
        color: symbol.color,
        opacity: symbol.opacity,
        fontFamily: 'var(--font-mono)',
        y: yOffset,
      }}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        rotateY: [0, 360],
      }}
      transition={{
        duration: symbol.duration,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      £
    </motion.div>
  );
};

export default CurrencyBackground;
