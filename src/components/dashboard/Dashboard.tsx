import React from 'react';
import { motion } from 'framer-motion';
import RealSalaryPanel from './RealSalaryPanel';
import CEOTimerPanel from './CEOTimerPanel';
import HousingRealityPanel from './HousingRealityPanel';
import TaxBreakdownPanel from './TaxBreakdownPanel';
import NationalRankPanel from './NationalRankPanel';
import GenerationGapPanel from './GenerationGapPanel';

interface DashboardProps {
  salary: number;
}

const Dashboard: React.FC<DashboardProps> = ({ salary }) => {
  const sources = [
    { name: 'ONS', desc: 'Wage and income distribution data (2024/25)' },
    { name: 'HMRC', desc: 'UK Tax and NI rates for 2025/26' },
    { name: 'High Pay Centre', desc: 'FTSE 100 CEO pay analysis' },
    { name: 'UK House Price Index', desc: 'Regional housing affordability data' },
    { name: 'Bank of England', desc: 'CPI Inflation and interest rate history' },
    { name: 'HM Treasury', desc: 'Government spending treemap breakdown' },
  ];

  return (
    <div className="relative w-full min-h-screen bg-abyss overflow-hidden">
      {/* Dynamic Scanning Line */}
      <div className="scanning-line z-0" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 space-y-12">
        {/* Dashboard Header Status */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-neon-cyan text-xs tracking-[0.5em] uppercase mb-4 flex items-center gap-3"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
              </span>
              Diagnostic Feed: Active
            </motion.div>
            <h1 className="text-5xl md:text-7xl tracking-tighter">
              The <span className="text-pure drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">Reality</span> Report
            </h1>
          </div>
          <div className="flex flex-col items-end gap-2 font-mono">
            <div className="text-[10px] text-ghost uppercase tracking-widest">Diagnostic ID</div>
            <div className="text-pure text-lg">PR-UK-2026-X9</div>
            <div className="text-[10px] text-neon-cyan/50 uppercase tracking-widest">System Time: {new Date().toLocaleTimeString()}</div>
          </div>
        </div>

        {/* High-Impact Grid Layout */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          <RealSalaryPanel salary={salary} />
          <CEOTimerPanel salary={salary} />
          <HousingRealityPanel salary={salary} />
          <TaxBreakdownPanel salary={salary} />
          <NationalRankPanel salary={salary} />
          <GenerationGapPanel />
        </motion.div>

        {/* Methodology Section */}
        <section id="methodology" className="pt-32 pb-12 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl tracking-tight">Technical Data Sources</h2>
            <div className="w-20 h-1 bg-neon-cyan mx-auto rounded-full shadow-neon-cyan-subtle" />
            <p className="text-ghost max-w-2xl mx-auto font-jakarta text-sm leading-relaxed">
              PayReality aggregates and normalizes real-time fiscal datasets from authorized UK government repositories. 
              Diagnostic outcomes represent median averages and are subject to 2025/26 threshold adjustments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sources.map((source, i) => (
              <motion.div 
                key={source.name} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-onyx/30 border border-white/5 hover:border-neon-cyan/30 transition-all group"
              >
                <h3 className="font-mono text-neon-cyan text-[10px] uppercase tracking-[0.3em] mb-4 group-hover:neon-text-cyan transition-all">{source.name}</h3>
                <p className="font-jakarta text-ghost text-xs leading-relaxed group-hover:text-pure transition-colors">{source.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 border-t border-white/5 text-center space-y-10">
          <div className="flex flex-col items-center gap-6">
            <div className="font-syne text-3xl text-pure tracking-tighter">
              PayReality<span className="text-neon-cyan drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">.uk</span>
            </div>
            <div className="flex gap-8 font-mono text-[9px] text-ghost uppercase tracking-[0.4em]">
              <span>[ Diagnostic v4.0.2 ]</span>
              <span>[ Encryption: AES-256 ]</span>
              <span>[ Core: React 19 ]</span>
            </div>
          </div>
          
          <div className="max-w-md mx-auto p-4 border border-white/5 bg-white/2 rounded-full backdrop-blur-sm">
            <p className="text-[10px] font-mono text-ghost uppercase tracking-[0.2em]">
              Built by <span className="text-pure">Harshit Baldota</span> | Day 8 of #30DaysChallenge
            </p>
          </div>
          
          {/* Bottom Gradient Bar */}
          <div className="relative h-[1px] w-full overflow-hidden bg-white/5">
            <motion.div 
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" 
            />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
