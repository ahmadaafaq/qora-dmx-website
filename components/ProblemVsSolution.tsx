
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Month 1', trad: 4000, ai: 4000 },
  { name: 'Month 2', trad: 4500, ai: 3000 },
  { name: 'Month 3', trad: 5200, ai: 2400 },
  { name: 'Month 4', trad: 6100, ai: 1800 },
  { name: 'Month 5', trad: 7000, ai: 1400 },
  { name: 'Month 6', trad: 8500, ai: 1100 },
];

export const ProblemVsSolution: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-dark-lighter/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-black mb-6">Traditional vs. Infrastructure</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Stop hiring more people to manage more complexity. Switch to an autonomous system that scales horizontally without friction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Traditional Side */}
          <div className="glass-card rounded-3xl p-8 border-red-500/10 border-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500 font-bold text-2xl">×</div>
              <div>
                <h3 className="text-2xl font-display font-black">Traditional Marketing</h3>
                <p className="text-red-400 text-sm font-bold uppercase tracking-widest">Inefficient & Costly</p>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              {[
                'Manual lead sorting & Excel chaos',
                'Human WhatsApp follow-ups (Delayed)',
                'Repetitive landing page builds',
                'Creative production bottlenecks',
                'Inconsistent conversion tracking',
                'High lead leakage & attrition',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                  <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-red-500/50 shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-dark/50 p-6 rounded-2xl border border-white/5">
              <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4 text-center">Operational Cost Over Time</p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorTrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="trad" stroke="#ef4444" fillOpacity={1} fill="url(#colorTrad)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AI Side */}
          <div className="glass-card rounded-3xl p-8 border-purple-500/30 border-2 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400 font-bold text-2xl">✓</div>
              <div>
                <h3 className="text-2xl font-display font-black">AstramX.ai Infrastructure</h3>
                <p className="text-purple-400 text-sm font-bold uppercase tracking-widest">Automated & Scalable</p>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              {[
                'AI Lead Scoring & Automated Routing',
                'Instant AI WhatsApp Conversations',
                'AI Voice Follow-ups (24/7)',
                'Landing Auto-Generator & Optimization',
                'Real-time Intelligence Dashboards',
                'Automated Nurture & Review Engine',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white font-medium text-sm">
                  <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-purple-500 shrink-0 shadow-[0_0_5px_#a855f7]"></span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-dark/50 p-6 rounded-2xl border border-white/5">
              <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4 text-center">Efficiency Gains Over Time</p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorAI" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="ai" stroke="#a855f7" fillOpacity={1} fill="url(#colorAI)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { val: '65-80%', label: 'Workload Reduction' },
            { val: '40-60%', label: 'Cost Reduction' },
            { val: '20-35%', label: 'Conversion Lift' },
            { val: '3x', label: 'Scaling Capacity' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl text-center border-white/5">
              <div className="text-3xl font-display font-black text-white mb-1">{stat.val}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
