import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SalaryInputProps {
  onAnalyze: (salary: number) => void;
}

const SalaryInput: React.FC<SalaryInputProps> = ({ onAnalyze }) => {
  const [inputValue, setInputValue] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisText, setAnalysisText] = useState('Adjusting for inflation...');
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatCurrency = (val: string) => {
    const num = val.replace(/\D/g, '');
    if (!num) return '';
    return Number(num).toLocaleString('en-GB');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setInputValue(val);

    // Emit particle
    if (val.length > inputValue.length) {
      const id = Date.now();
      setParticles(prev => [...prev, { id, x: Math.random() * 20 - 10, y: 0 }]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== id));
      }, 1000);
    }
  };

  const handleAnalyze = () => {
    if (!inputValue) return;
    setIsAnalyzing(true);
  };

  useEffect(() => {
    if (isAnalyzing) {
      const duration = 3000; // 3 seconds total
      const interval = 30;
      const step = (interval / duration) * 100;

      const timer = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => onAnalyze(Number(inputValue)), 500);
            return 100;
          }
          return prev + step;
        });
      }, interval);

      const texts = [
        "Adjusting for inflation...",
        "Calculating purchasing power...",
        "Cross-referencing HMRC data...",
        "Mapping income percentile...",
        "Computing housing affordability...",
        "Generating tax breakdown...",
      ];
      let textIdx = 0;
      const textTimer = setInterval(() => {
        textIdx = (textIdx + 1) % texts.length;
        setAnalysisText(texts[textIdx]);
      }, 400);

      return () => {
        clearInterval(timer);
        clearInterval(textTimer);
      };
    }
  }, [isAnalyzing, inputValue, onAnalyze]);

  return (
    <div className="relative w-full py-24 flex flex-col items-center justify-center bg-abyss overflow-hidden">
      <AnimatePresence mode="wait">
        {!isAnalyzing ? (
          <motion.div
            key="input-gateway"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="flex flex-col items-center gap-8 z-10"
          >
            <div className="relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 font-mono text-3xl text-neon-cyan z-20">£</span>
              <input
                ref={inputRef}
                type="text"
                value={formatCurrency(inputValue)}
                onChange={handleChange}
                placeholder="35,000"
                className="w-[320px] sm:w-[500px] h-20 bg-slate border-2 border-neon-cyan/20 rounded-2xl px-14 font-mono text-3xl text-pure placeholder:text-ghost focus:outline-none focus:border-neon-cyan shadow-neon-cyan-subtle focus:shadow-neon-cyan-intense transition-all duration-300 breathing-glow"
              />
              
              {/* Particles */}
              {particles.map(p => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 1, y: 0, x: p.x }}
                  animate={{ opacity: 0, y: -50, x: p.x + (Math.random() * 20 - 10) }}
                  className="absolute left-1/2 top-1/2 w-1 h-1 bg-neon-cyan rounded-full pointer-events-none"
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAnalyze}
              className="group relative w-full sm:w-[500px] h-16 bg-transparent border-2 border-neon-cyan overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-neon-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 font-mono text-lg uppercase tracking-[0.3em] text-neon-cyan group-hover:text-abyss transition-colors duration-300">
                Analyze My Salary
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="analysis-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-8 z-10 w-full max-w-xl px-6"
          >
            <div className="font-mono text-2xl text-pure tracking-widest uppercase">
              Analyzing £{formatCurrency(inputValue)}
            </div>
            
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${analysisProgress}%` }}
                className="h-full bg-neon-cyan shadow-neon-cyan-medium"
              />
            </div>

            <motion.div
              key={analysisText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-mono text-sm text-ghost tracking-wider uppercase"
            >
              {analysisText}
            </motion.div>

            {analysisProgress === 100 && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 10, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 bg-neon-cyan rounded-full pointer-events-none z-[100]"
                style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .breathing-glow {
          animation: breathing 2s infinite ease-in-out;
        }
        @keyframes breathing {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 240, 255, 0.1); }
          50% { box-shadow: 0 0 40px rgba(0, 240, 255, 0.2); border-color: rgba(0, 240, 255, 0.4); }
        }
      `}</style>
    </div>
  );
};

export default SalaryInput;
