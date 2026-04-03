import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-abyss">
      {/* Blade Runner / Terminal Background */}
      <div className="absolute inset-0 z-0">
        {/* Dynamic Scan Line */}
        <motion.div 
          animate={{ y: ['-100%', '200%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-x-0 h-[30vh] bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent z-10 pointer-events-none"
        />
        
        {/* Static Grid lines */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ 
            backgroundImage: `linear-gradient(to right, rgba(0, 240, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 240, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Binary/Data Stream (Ambient) */}
        <div className="absolute inset-0 flex justify-around opacity-5 select-none pointer-events-none font-mono text-[8px] overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              {Array.from({ length: 100 }).map((_, j) => (
                <div key={j}>{Math.random() > 0.5 ? '1' : '0'}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="block font-mono text-neon-cyan tracking-[0.4em] uppercase text-xs sm:text-sm mb-6 animate-glitch"
        >
          [ SYSTEM STATUS: OPERATIONAL ]
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-archivo text-clamp(3rem, 7vw, 6rem) leading-none text-pure mb-8 text-shadow-neon-cyan tracking-tighter"
        >
          Your Salary <br /> Is Lying to You.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-jakarta text-ghost text-lg sm:text-xl max-w-2xl mx-auto mb-12"
        >
          Unlock the structural reality of your earnings. <br />
          Real-time UK fiscal diagnostic. No sugar coating.
        </motion.p>

        {/* Stat Pills */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {[
            { label: 'Median CEO Pay', value: '£4.58M', color: 'magenta' },
            { label: 'CEO:Worker Ratio', value: '122:1', color: 'amber' },
            { label: 'Purchasing Power Loss', value: '23%', color: 'cyan' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className={`px-6 py-3 rounded-xl border border-white/5 bg-onyx/40 backdrop-blur-md shadow-neon-${stat.color}-subtle`}
            >
              <div className="font-archivo text-pure text-lg">{stat.value}</div>
              <div className="font-mono text-[10px] uppercase text-ghost tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <motion.div className="w-1 h-1 rounded-full bg-neon-cyan" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
