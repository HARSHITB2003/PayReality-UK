import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import TiltCard from '../TiltCard';

interface CEOTimerPanelProps {
  salary: number;
}

const CEOTimerPanel: React.FC<CEOTimerPanelProps> = ({ salary }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0, ms: 0 });
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const ceoAnnualPay = 4580000;
  const totalSecondsToEarn = (salary / ceoAnnualPay) * (365 * 24 * 60 * 60);

  useEffect(() => {
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remaining = Math.max(totalSecondsToEarn - elapsed, 0);
      
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor((remaining % 3600) / 60);
      const seconds = Math.floor(remaining % 60);
      const ms = Math.floor((remaining % 1) * 100);
      
      setTimeLeft({ hours, minutes, seconds, ms });
      
      if (remaining <= 0) clearInterval(timer);
    }, 40);

    return () => clearInterval(timer);
  }, [totalSecondsToEarn]);

  return (
    <TiltCard accentColor="magenta" className="col-span-2">
      <div ref={ref} className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div>
              <div className="font-mono text-neon-magenta tracking-[0.4em] uppercase text-[10px] mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta animate-pulse" />
                FTSE 100 CEO EARNINGS COUNTER
              </div>
              <div className="font-archivo text-clamp(2.5rem, 6vw, 5.5rem) text-pure leading-none flex items-baseline gap-2 tracking-tighter">
                <span className="tabular-nums drop-shadow-[0_0_15px_rgba(255,0,110,0.3)]">{timeLeft.hours}</span>
                <span className="text-xl text-ghost font-mono uppercase">h</span>
                <span className="tabular-nums drop-shadow-[0_0_15px_rgba(255,0,110,0.3)]">{timeLeft.minutes}</span>
                <span className="text-xl text-ghost font-mono uppercase">m</span>
                <span className="tabular-nums text-neon-magenta drop-shadow-[0_0_15px_rgba(255,0,110,0.5)]">{timeLeft.seconds}</span>
                <span className="text-xl text-ghost font-mono uppercase">s</span>
                <span className="text-2xl tabular-nums text-neon-magenta/50 font-mono">.{timeLeft.ms.toString().padStart(2, '0')}</span>
              </div>
              <p className="font-jakarta text-ghost mt-8 text-sm leading-relaxed max-w-md">
                Time remaining until a median FTSE 100 CEO earns your entire annual salary of <span className="text-pure font-bold">£{salary.toLocaleString()}</span>.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-6 rounded-2xl bg-abyss/40 border border-neon-magenta/20 backdrop-blur-md relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex justify-between items-end mb-4">
                <div className="font-mono text-[10px] text-ghost uppercase tracking-widest">Velocity Comparison</div>
                <div className="font-archivo text-xl text-neon-magenta">122:1 RATIO</div>
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono text-ghost uppercase">
                    <span>Your Hourly rate</span>
                    <span className="text-neon-cyan">£{(salary / 2080).toFixed(2)}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '1%' } : {}}
                      className="h-full bg-neon-cyan shadow-neon-cyan-subtle"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono text-ghost uppercase">
                    <span>CEO Hourly rate</span>
                    <span className="text-neon-magenta">£{(4580000 / 2080).toFixed(2)}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : {}}
                      className="h-full bg-neon-magenta shadow-neon-magenta-medium shimmer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .shimmer {
          background: linear-gradient(
            90deg,
            #FF006E 0%,
            #FF4D94 50%,
            #FF006E 100%
          );
          background-size: 200% 100%;
          animation: shimmer 2s infinite linear;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </TiltCard>
  );
};

export default CEOTimerPanel;
