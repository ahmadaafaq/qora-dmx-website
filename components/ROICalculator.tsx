
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const ROICalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    spend: 10000,
    cpl: 200,
    conv: 5,
    team: 5
  });

  const results = useMemo(() => {
    const leads = inputs.spend / inputs.cpl;
    const currentRevenue = leads * (inputs.conv / 100) * 5000; // Assuming $5k ACV
    
    // AI improvements
    const aiConv = inputs.conv * 1.3;
    const aiLeads = leads; // Same spend
    const aiRevenue = aiLeads * (aiConv / 100) * 5000;
    
    // Staff savings
    const currentStaffCost = inputs.team * 4000; // $4k/mo avg cost
    const aiStaffCost = (inputs.team * 0.3) * 4000; // 70% reduction

    return {
      currentTotal: currentRevenue - inputs.spend - currentStaffCost,
      aiTotal: aiRevenue - inputs.spend - aiStaffCost,
      lift: (((aiRevenue - inputs.spend - aiStaffCost) / (currentRevenue - inputs.spend - currentStaffCost)) - 1) * 100,
      savings: currentStaffCost - aiStaffCost
    };
  }, [inputs]);

  const chartData = [
    { name: 'Traditional', profit: Math.round(results.currentTotal) },
    { name: 'AstramX.ai', profit: Math.round(results.aiTotal) },
  ];

  return (
    <section id="calculator" className="py-24 bg-dark-lighter relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-black mb-4">ROI Simulator</h2>
          <p className="text-gray-400">Calculate exactly how much "Manual Marketing" is costing you.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-dark rounded-[3rem] p-8 md:p-12 border border-white/10 shadow-2xl">
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-bold text-gray-400">Monthly Ad Spend</label>
                <span className="text-purple-400 font-black">${inputs.spend.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="1000" max="100000" step="1000" 
                value={inputs.spend} onChange={(e) => setInputs({...inputs, spend: parseInt(e.target.value)})}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <label className="text-sm font-bold text-gray-400">Current Cost Per Lead (CPL)</label>
                <span className="text-purple-400 font-black">${inputs.cpl}</span>
              </div>
              <input 
                type="range" min="10" max="1000" step="10" 
                value={inputs.cpl} onChange={(e) => setInputs({...inputs, cpl: parseInt(e.target.value)})}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Conv. Rate (%)</label>
                <input 
                  type="number" value={inputs.conv} onChange={(e) => setInputs({...inputs, conv: parseFloat(e.target.value)})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2">Marketing Team Size</label>
                <input 
                  type="number" value={inputs.team} onChange={(e) => setInputs({...inputs, team: parseInt(e.target.value)})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="p-6 glass-card rounded-2xl border-emerald-500/20 bg-emerald-500/5">
              <div className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-1">Annual Savings Potential</div>
              <div className="text-4xl font-black text-white">${(results.savings * 12).toLocaleString()}</div>
              <p className="text-xs text-emerald-400/60 mt-2">Based on operational efficiency and staff optimization.</p>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex-grow min-h-[300px] mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#9ca3af', fontSize: 12}} 
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{backgroundColor: '#12121a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#ffffff'}}
                    itemStyle={{ color: '#ffffff' }}
                  />
                  <Bar dataKey="profit" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#4b5563' : '#a855f7'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl font-black text-purple-400">+{Math.round(results.lift)}%</div>
                <div className="text-[10px] uppercase font-bold text-gray-500">Net Profit Lift</div>
              </div>
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl font-black text-blue-400">-70%</div>
                <div className="text-[10px] uppercase font-bold text-gray-500">Ops Overhead</div>
              </div>
            </div>
            
            <button className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 py-4 rounded-xl font-black text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all">
              REQUEST DETAILED REPORT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
