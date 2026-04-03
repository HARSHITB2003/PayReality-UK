import React from 'react';
import { motion, useInView } from 'framer-motion';
import TiltCard from '../TiltCard';

const items = [
  { name: 'Pint of Beer', v2004: 2.30, v2026: 5.80 },
  { name: 'Weekly Grocery', v2004: 62, v2026: 118 },
  { name: 'Monthly Rent', v2004: 550, v2026: 1280 },
  { name: 'Litre of Petrol', v2004: 0.80, v2026: 1.45 },
  { name: 'Uni Degree (yr)', v2004: 3000, v2026: 9250 },
  { name: 'Train Season Ticket', v2004: 1200, v2026: 3400 },
];

const GenerationGapPanel: React.FC = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <TiltCard accentColor="violet" className="col-span-2 lg:col-span-1">
      <div ref={ref} className="space-y-6">
        <div className="font-mono text-neon-violet tracking-[0.3em] uppercase text-xs">
          THE GENERATION GAP
        </div>

        <div className="space-y-5">
          {items.map((item, i) => {
            const increase = ((item.v2026 - item.v2004) / item.v2004) * 100;
            return (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between font-mono text-[10px] text-ghost uppercase">
                  <span>{item.name}</span>
                  <span className="text-neon-magenta">+{increase.toFixed(0)}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden flex">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '30%' } : {}}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-neon-cyan/40"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${30 * (item.v2026 / item.v2004 - 1)}%` } : {}}
                      transition={{ duration: 1, delay: i * 0.1 + 0.5 }}
                      className="h-full bg-neon-violet"
                    />
                  </div>
                  <div className="font-mono text-[9px] text-pure w-12 text-right">
                    £{item.v2026.toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-6 border-t border-white/5">
          <div className="p-4 bg-neon-magenta/5 border-l-2 border-neon-magenta rounded-r-xl">
            <p className="font-jakarta text-xs text-pearl leading-relaxed">
              Average UK wages grew <span className="text-neon-cyan">62%</span> since 2004. The cost of living grew <span className="text-neon-magenta">92%</span>. The gap is your lost quality of life.
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

export default GenerationGapPanel;
