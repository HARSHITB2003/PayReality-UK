import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import TiltCard from '../TiltCard';

interface HousingRealityPanelProps {
  salary: number;
}

const regions = [
  { name: 'London', avgPrice: 530000 },
  { name: 'South East', avgPrice: 380000 },
  { name: 'North West', avgPrice: 210000 },
  { name: 'North East', avgPrice: 165000 },
  { name: 'Yorkshire', avgPrice: 200000 },
  { name: 'Wales', avgPrice: 195000 },
  { name: 'Scotland', avgPrice: 190000 },
  { name: 'West Midlands', avgPrice: 240000 },
  { name: 'East Midlands', avgPrice: 235000 },
  { name: 'South West', avgPrice: 310000 },
  { name: 'East', avgPrice: 340000 },
  { name: 'Northern Ireland', avgPrice: 175000 },
];

const HousingRealityPanel: React.FC<HousingRealityPanelProps> = ({ salary }) => {
  const [selectedRegion, setSelectedRegion] = useState(regions[2]); // Default North West
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const postTaxMonthly = (salary * 0.75) / 12; // Very simplified tax for calc
  const deposit = selectedRegion.avgPrice * 0.1;
  const monthlySavings = postTaxMonthly * 0.1;
  const yearsToSave = deposit / (monthlySavings * 12);

  const monthlyBreakdown = [
    { name: 'Rent/Mortgage', value: 35, color: '#8B5CF6' },
    { name: 'Tax & NI', value: 25, color: '#FFB800' },
    { name: 'Bills & Energy', value: 12, color: '#FF006E' },
    { name: 'Food', value: 13, color: '#39FF14' },
    { name: 'Transport', value: 8, color: '#00F0FF' },
    { name: 'Remaining', value: 7, color: '#1E1E26' },
  ];

  const chartData = Array.from({ length: 26 }, (_, i) => ({
    year: 2000 + i,
    price: selectedRegion.avgPrice * Math.pow(1.04, i - 25), // Rough historic price curve
    salaryAffordability: salary * 4.5, // 4.5x salary mortgage
  }));

  return (
    <TiltCard accentColor="violet" className="col-span-2 lg:col-span-1">
      <div ref={ref} className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="font-mono text-neon-violet tracking-[0.3em] uppercase text-xs">
            YOUR HOUSING REALITY
          </div>
          <select 
            value={selectedRegion.name}
            onChange={(e) => setSelectedRegion(regions.find(r => r.name === e.target.value)!)}
            className="bg-slate border border-white/10 rounded-full px-4 py-1 text-xs font-mono text-pure focus:outline-none focus:border-neon-violet transition-colors"
          >
            {regions.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
          </select>
        </div>

        <div className="text-center lg:text-left">
          <div className="text-ghost text-sm mb-1 uppercase tracking-wider font-mono">Years to save a 10% deposit:</div>
          <div className="font-archivo text-5xl text-neon-violet leading-none">
            {yearsToSave.toFixed(1)} YEARS
          </div>
          <div className="text-ghost text-[10px] mt-2 uppercase font-mono">
            Based on saving 10% of your post-tax salary (£{Math.floor(monthlySavings).toLocaleString()}/mo)
          </div>
        </div>

        {/* Area Chart */}
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAfford" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="year" hide />
              <YAxis hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#141419', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ fontFamily: 'Space Mono', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="price" stroke="#8B5CF6" fill="url(#colorPrice)" strokeWidth={2} />
              <Area type="monotone" dataKey="salaryAffordability" stroke="#00F0FF" fill="url(#colorAfford)" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart */}
        <div className="flex items-center gap-6">
          <div className="h-[120px] w-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={monthlyBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={55}
                  paddingAngle={5}
                  dataKey="value"
                  animationDuration={1500}
                >
                  {monthlyBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-2">
            {monthlyBreakdown.slice(0, 4).map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="font-mono text-[9px] text-ghost uppercase truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

export default HousingRealityPanel;
