import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CurrencyBackground from './components/CurrencyBackground';
import BootSequence from './components/BootSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SalaryInput from './components/SalaryInput';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [salary, setSalary] = useState<number | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleAnalyze = (val: number) => {
    setSalary(val);
    setShowDashboard(true);
    // Smooth scroll to dashboard after transition
    setTimeout(() => {
      document.getElementById('dashboard-view')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="relative min-h-screen bg-abyss text-pearl selection:bg-neon-cyan/30">
      {/* 1. Page Load Boot Sequence */}
      <BootSequence onComplete={() => setIsBooted(true)} />

      {/* 2. Ambient Background */}
      <CurrencyBackground />

      {/* 3. Main Content */}
      <AnimatePresence>
        {isBooted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            
            <main>
              {/* Hero Section */}
              <Hero />

              {/* The Gateway - Salary Input */}
              <div id="salary-input" className="relative z-10 border-t border-white/5">
                <SalaryInput onAnalyze={handleAnalyze} />
              </div>

              {/* Dashboard Reveal */}
              <AnimatePresence>
                {showDashboard && salary !== null && (
                  <motion.div
                    id="dashboard-view"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="relative z-10 bg-abyss/50 backdrop-blur-xl border-t border-white/5"
                  >
                    <Dashboard salary={salary} />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
