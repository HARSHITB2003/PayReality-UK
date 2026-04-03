import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsComplete(true);
      setTimeout(onComplete, 1000); // Wait for the split animation to finish
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[999] bg-abyss flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Central Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100vw' }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="h-[2px] bg-neon-cyan shadow-neon-cyan-medium relative"
          >
            {/* Split Reveal - Top and Bottom Curtains */}
            <motion.div
              initial={{ height: 0 }}
              animate={isComplete ? { height: '50vh' } : { height: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 right-0 bg-abyss"
              style={{ transform: 'translateY(100%)' }}
            />
            <motion.div
              initial={{ height: 0 }}
              animate={isComplete ? { height: '50vh' } : { height: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute top-0 left-0 right-0 bg-abyss"
              style={{ transform: 'translateY(-100%)' }}
            />
          </motion.div>

          {/* Glitchy Text (optional, adds atmosphere) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1] }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute font-mono text-neon-cyan text-sm tracking-widest uppercase"
            style={{ top: 'calc(50% + 20px)' }}
          >
            Initializing Financial Reality Engine...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
