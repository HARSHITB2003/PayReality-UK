import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-[100] h-20 px-6 sm:px-12 flex items-center justify-between border-b border-white/5 bg-abyss/80 backdrop-blur-md"
    >
      <div className="flex items-center gap-2">
        <span className="font-syne text-2xl text-pure">
          PayReality<span className="text-neon-cyan">.uk</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 font-mono text-[10px] uppercase tracking-widest text-ghost">
        <a href="#how-it-works" className="hover:text-neon-cyan transition-colors">How It Works</a>
        <a href="#dashboard" className="hover:text-neon-cyan transition-colors">Dashboard</a>
        <a href="#methodology" className="hover:text-neon-cyan transition-colors">Methodology</a>
        <button className="px-6 py-2 rounded-full border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-abyss transition-all">
          Enter Salary
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
