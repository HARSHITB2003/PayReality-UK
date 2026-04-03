import React from 'react';
import { motion } from 'framer-motion';

const SalaryGalaxy: React.FC = () => {
  const orbits = [
    { name: 'Inflation', size: 12, radius: 80, color: '#FF006E', speed: 15 },
    { name: 'Tax', size: 10, radius: 120, color: '#FFB800', speed: 25 },
    { name: 'Housing', size: 14, radius: 160, color: '#8B5CF6', speed: 40 },
    { name: 'CEO Pay', size: 24, radius: 220, color: '#FF006E', speed: 60, isCEO: true },
    { name: 'Bills', size: 8, radius: 260, color: '#39FF14', speed: 30 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none perspective-1000">
      <div 
        className="relative w-full h-full flex items-center justify-center"
        style={{ transform: 'rotateX(60deg)' }}
      >
        {/* Core - Your Salary */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              '0 0 20px rgba(0, 240, 255, 0.4)',
              '0 0 60px rgba(0, 240, 255, 0.6)',
              '0 0 20px rgba(0, 240, 255, 0.4)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute z-10 w-16 h-16 rounded-full bg-neon-cyan flex items-center justify-center shadow-neon-cyan-intense"
          style={{ transform: 'rotateX(-60deg)' }}
        >
          <span className="text-abyss font-archivo text-xl">£</span>
        </motion.div>

        {/* Orbiting Elements */}
        {orbits.map((orbit) => (
          <div
            key={orbit.name}
            className="absolute rounded-full border border-white/5"
            style={{
              width: orbit.radius * 2,
              height: orbit.radius * 2,
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: orbit.speed,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0"
            >
              <motion.div
                className="absolute rounded-full flex items-center justify-center"
                style={{
                  width: orbit.size,
                  height: orbit.size,
                  backgroundColor: orbit.color,
                  top: '50%',
                  left: -orbit.size / 2,
                  marginTop: -orbit.size / 2,
                  boxShadow: `0 0 20px ${orbit.color}`,
                }}
              >
                {/* Keep label upright */}
                <div 
                  className="absolute whitespace-nowrap text-[8px] font-mono uppercase text-pearl/50 mt-10"
                  style={{ transform: 'rotateX(-60deg)' }}
                >
                  {orbit.name}
                </div>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalaryGalaxy;
