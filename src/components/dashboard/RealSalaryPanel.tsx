import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import TiltCard from '../TiltCard';

interface RealSalaryPanelProps {
  salary: number;
}

const RealSalaryPanel: React.FC<RealSalaryPanelProps> = ({ salary }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const inflationData = [
    { year: 2004, nominal: salary, real: salary * (45200 / 35000) },
    { year: 2006, nominal: salary, real: salary * (42100 / 35000) },
    { year: 2008, nominal: salary, real: salary * (39800 / 35000) },
    { year: 2010, nominal: salary, real: salary * (38200 / 35000) },
    { year: 2012, nominal: salary, real: salary * (36100 / 35000) },
    { year: 2014, nominal: salary, real: salary },
    { year: 2016, nominal: salary, real: salary * (33400 / 35000) },
    { year: 2018, nominal: salary, real: salary * (31600 / 35000) },
    { year: 2020, nominal: salary, real: salary * (30800 / 35000) },
    { year: 2022, nominal: salary, real: salary * (28200 / 35000) },
    { year: 2024, nominal: salary, real: salary * (27400 / 35000) },
    { year: 2026, nominal: salary, real: salary * (26845 / 35000) },
  ];

  const currentRealValue = inflationData[inflationData.length - 1].real;
  const percentageLost = ((salary - currentRealValue) / salary) * 100;

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = currentRealValue;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setDisplayValue(end);
          clearInterval(timer);
        } else {
          setDisplayValue(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, currentRealValue]);

  return (
    <TiltCard accentColor="cyan" className="col-span-2">
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Terminal Numbers */}
        <div className="space-y-8">
          <div>
            <div className="font-mono text-neon-cyan tracking-[0.4em] uppercase text-[10px] mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
              PURCHASING POWER DIAGNOSTIC
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-neon-cyan/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              <div className="relative font-archivo text-clamp(3rem, 6vw, 5.5rem) text-pure leading-none tracking-tighter flex items-baseline">
                £{Math.floor(displayValue).toLocaleString()}
                <span className="text-xl text-ghost font-mono ml-4 uppercase tracking-normal">REAL</span>
              </div>
            </div>
            <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="font-jakarta text-ghost text-sm leading-relaxed">
                Fiscal value of your <span className="text-pure font-bold">£{salary.toLocaleString()}</span> salary adjusted to 2014 inflation-baseline.
              </p>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 rounded-full bg-neon-magenta/10 border border-neon-magenta/30 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-magenta animate-pulse" />
                  <span className="font-mono text-[10px] text-pure uppercase tracking-wider">{percentageLost.toFixed(1)}% DEPRECIATION</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Technical Chart */}
        <div className="h-[320px] w-full relative group">
          <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl rounded-full" />
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={inflationData}>
              <defs>
                <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF006E" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FF006E" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorNominal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis 
                dataKey="year" 
                stroke="#8B8BA3" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                fontFamily="Space Mono"
                dy={10}
              />
              <YAxis hide domain={['dataMin - 5000', 'dataMax + 5000']} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F0F12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                itemStyle={{ fontFamily: 'Space Mono', fontSize: '11px', textTransform: 'uppercase' }}
                labelStyle={{ fontFamily: 'Space Mono', color: '#8B8BA3', marginBottom: '8px', fontSize: '10px' }}
                cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
              />
              <Area 
                type="monotone" 
                dataKey="nominal" 
                stroke="#00F0FF" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorNominal)"
                strokeDasharray="5 5"
              />
              <Area 
                type="monotone" 
                dataKey="real" 
                stroke="#FF006E" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorReal)" 
                animationDuration={2500}
                className="drop-shadow-[0_0_10px_rgba(255,0,110,0.5)]"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </TiltCard>
  );
};

export default RealSalaryPanel;
