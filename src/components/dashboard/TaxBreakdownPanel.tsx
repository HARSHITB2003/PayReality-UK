import React from 'react';
import { motion, useInView } from 'framer-motion';
import TiltCard from '../TiltCard';

interface TaxBreakdownPanelProps {
  salary: number;
}

const TaxBreakdownPanel: React.FC<TaxBreakdownPanelProps> = ({ salary }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const calculateTax = (amount: number) => {
    let incomeTax = 0;
    if (amount > 12570) {
      const basic = Math.min(amount, 50270) - 12570;
      incomeTax += basic * 0.2;
    }
    if (amount > 50270) {
      const higher = Math.min(amount, 125140) - 50270;
      incomeTax += higher * 0.4;
    }
    if (amount > 125140) {
      const additional = amount - 125140;
      incomeTax += additional * 0.45;
    }

    let ni = 0;
    if (amount > 12570) {
      const main = Math.min(amount, 50270) - 12570;
      ni += main * 0.08;
    }
    if (amount > 50270) {
      const upper = amount - 50270;
      ni += upper * 0.02;
    }

    return { incomeTax, ni, total: incomeTax + ni };
  };

  const { total } = calculateTax(salary);
  const taxRate = (total / salary) * 100;

  const categories = [
    { name: 'NHS & Health', pct: 20.2, color: '#00F0FF', grid: 'col-span-2 row-span-2' },
    { name: 'Welfare', pct: 22.1, color: '#FFB800', grid: 'col-span-2 row-span-1' },
    { name: 'Education', pct: 11.4, color: '#39FF14', grid: 'col-span-1 row-span-1' },
    { name: 'Defence', pct: 5.8, color: '#FF006E', grid: 'col-span-1 row-span-1' },
    { name: 'Debt Interest', pct: 7.8, color: '#8B5CF6', grid: 'col-span-1 row-span-1' },
    { name: 'Public Safety', pct: 4.7, color: '#FFB800', grid: 'col-span-1 row-span-1' },
    { name: 'Other', pct: 28.0, color: '#16161D', grid: 'col-span-2 row-span-1' },
  ];

  return (
    <TiltCard accentColor="amber" className="col-span-2 lg:col-span-1">
      <div ref={ref} className="space-y-8">
        <div className="flex justify-between items-start">
          <div className="font-mono text-neon-amber tracking-[0.4em] uppercase text-[10px] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-amber animate-pulse" />
            GOVERNMENT REVENUE EXTRACTION
          </div>
          <div className="font-mono text-[9px] text-ghost bg-white/5 px-2 py-1 rounded">2025/26 FISCAL DATA</div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="font-mono text-[9px] text-ghost uppercase">Extraction Rate</div>
            <div className="font-archivo text-4xl text-pure tracking-tighter">
              {taxRate.toFixed(1)}%
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} 
                animate={isInView ? { width: `${taxRate}%` } : {}} 
                className="h-full bg-neon-amber shadow-neon-amber-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[9px] text-ghost uppercase">Annual Contribution</div>
            <div className="font-archivo text-4xl text-neon-amber tracking-tighter">
              £{Math.floor(total).toLocaleString()}
            </div>
            <div className="font-mono text-[8px] text-ghost uppercase">Total Tax + NI Contribution</div>
          </div>
        </div>

        {/* Technical Treemap */}
        <div className="grid grid-cols-4 grid-rows-3 gap-2 h-[280px]">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02, translateZ: 10 }}
              className={`${cat.grid} relative rounded-xl p-3 flex flex-col justify-between overflow-hidden group border border-white/5`}
              style={{ backgroundColor: `${cat.color}10` }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                style={{ backgroundColor: `${cat.color}15`, boxShadow: `inset 0 0 20px ${cat.color}20` }}
              />
              
              <div className="relative z-10 flex justify-between items-start">
                <div className="font-mono text-[8px] text-pure/60 uppercase font-bold tracking-tighter">{cat.name}</div>
                <div className="font-mono text-[8px] text-pure/40">{cat.pct}%</div>
              </div>
              
              <div className="relative z-10">
                <div className="font-archivo text-lg text-pure drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                  £{Math.floor((total * cat.pct) / 100).toLocaleString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-neon-magenta/5 border border-neon-magenta/20 flex gap-4 items-center">
          <div className="w-10 h-10 rounded-full bg-neon-magenta/10 flex items-center justify-center border border-neon-magenta/20 animate-pulse">
            <span className="font-archivo text-neon-magenta text-lg">!</span>
          </div>
          <div className="flex-1">
            <div className="font-mono text-[9px] text-neon-magenta uppercase font-bold mb-1">National Debt Service Charge</div>
            <p className="font-jakarta text-[11px] text-pearl/80 leading-relaxed">
              Every working day, <span className="text-pure font-bold">£{Math.floor((total * 0.078) / 260).toLocaleString()}</span> of your taxes pays interest on national debt before a single public service is funded.
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

export default TaxBreakdownPanel;
