import React from 'react';
import { motion, useInView } from 'framer-motion';
import TiltCard from '../TiltCard';

interface NationalRankPanelProps {
  salary: number;
}

const percentiles = [
  { val: 15000, p: 10 }, { val: 20000, p: 20 }, { val: 25000, p: 32 },
  { val: 30000, p: 43 }, { val: 35000, p: 54 }, { val: 40000, p: 62 },
  { val: 45000, p: 69 }, { val: 50000, p: 75 }, { val: 60000, p: 82 },
  { val: 70000, p: 87 }, { val: 80000, p: 90 }, { val: 100000, p: 94 },
  { val: 125000, p: 97 }, { val: 150000, p: 98 }, { val: 200000, p: 99 },
];

const NationalRankPanel: React.FC<NationalRankPanelProps> = ({ salary }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const getPercentile = (s: number) => {
    if (s <= percentiles[0].val) return percentiles[0].p;
    if (s >= percentiles[percentiles.length - 1].val) return percentiles[percentiles.length - 1].p;
    for (let i = 0; i < percentiles.length - 1; i++) {
      if (s >= percentiles[i].val && s < percentiles[i + 1].val) {
        const pRange = percentiles[i + 1].p - percentiles[i].p;
        const sRange = percentiles[i + 1].val - percentiles[i].val;
        return percentiles[i].p + ((s - percentiles[i].val) / sRange) * pRange;
      }
    }
    return 50;
  };

  const percentile = getPercentile(salary);
  const rotation = (percentile / 100) * 180 - 90;

  return (
    <TiltCard accentColor="lime" className="col-span-2 lg:col-span-1">
      <div ref={ref} className="space-y-10">
        <div className="flex justify-between items-start">
          <div className="font-mono text-neon-lime tracking-[0.4em] uppercase text-[10px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse" />
            INCOME DISTRIBUTION DIAGNOSTIC
          </div>
          <div className="font-mono text-[9px] text-ghost bg-white/5 px-2 py-1 rounded">DATA REF: ONS 2024</div>
        </div>

        <div className="relative flex justify-center py-4">
          {/* Technical Instrument Gauge */}
          <div className="relative w-full max-w-[320px] aspect-[2/1] flex flex-col items-center">
            <svg viewBox="0 0 200 100" className="w-full drop-shadow-[0_0_20px_rgba(57,255,20,0.2)]">
              {/* Outer Glow Ring */}
              <path d="M 10 90 A 90 90 0 0 1 190 90" fill="none" stroke="rgba(57,255,20,0.05)" strokeWidth="1" />
              
              {/* Background Arc */}
              <path d="M 25 90 A 75 75 0 0 1 175 90" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" strokeLinecap="round" />
              
              {/* Ticks */}
              {Array.from({ length: 11 }).map((_, i) => {
                const angle = (i * 18) - 180;
                const x1 = 100 + 82 * Math.cos((angle * Math.PI) / 180);
                const y1 = 90 + 82 * Math.sin((angle * Math.PI) / 180);
                const x2 = 100 + 72 * Math.cos((angle * Math.PI) / 180);
                const y2 = 90 + 72 * Math.sin((angle * Math.PI) / 180);
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i * 10 <= percentile ? 'rgba(57,255,20,0.4)' : 'rgba(255,255,255,0.1)'} strokeWidth="1" />;
              })}

              {/* Progress Arc */}
              <path
                d="M 25 90 A 75 75 0 0 1 175 90"
                fill="none"
                stroke="url(#limeGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="235.6"
                strokeDashoffset={235.6 - (percentile / 100) * 235.6}
                style={{ transition: 'stroke-dashoffset 2s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              />
              
              <defs>
                <linearGradient id="limeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF006E" />
                  <stop offset="50%" stopColor="#FFB800" />
                  <stop offset="100%" stopColor="#39FF14" />
                </linearGradient>
              </defs>

              {/* Needle */}
              <motion.g
                initial={{ rotate: -90, originX: '100px', originY: '90px' }}
                animate={isInView ? { rotate: rotation } : {}}
                transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.5 }}
              >
                <line x1="100" y1="90" x2="100" y2="25" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" className="drop-shadow-[0_0_5px_rgba(57,255,20,0.8)]" />
                <circle cx="100" cy="90" r="5" fill="#0F0F12" stroke="#39FF14" strokeWidth="2" />
              </motion.g>
            </svg>

            <div className="absolute bottom-2 flex flex-col items-center">
              <div className="font-archivo text-6xl text-pure flex items-baseline tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                {Math.floor(percentile)}
                <span className="text-xl text-ghost font-mono ml-1 uppercase">th</span>
              </div>
              <div className="font-mono text-[10px] text-neon-lime uppercase tracking-[0.3em] font-bold">Percentile</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-abyss/40 border border-white/5 space-y-2">
            <div className="font-mono text-[9px] text-ghost uppercase">Income Status</div>
            <div className="font-archivo text-lg text-pure uppercase">
              {percentile > 90 ? 'Top 10% Elite' : percentile > 50 ? 'Above Median' : 'Below Median'}
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="h-full w-1/3 bg-neon-lime/20" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-abyss/40 border border-white/5 space-y-2">
            <div className="font-mono text-[9px] text-ghost uppercase">Raise for Top 1%</div>
            <div className="font-archivo text-lg text-neon-lime">
              +£{(170000 - salary).toLocaleString()}
            </div>
            <div className="font-mono text-[8px] text-ghost">TARGET: £170,000/YR</div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

export default NationalRankPanel;
