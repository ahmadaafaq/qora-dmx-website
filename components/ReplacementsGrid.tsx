
import React from 'react';

const REPLACEMENTS = [
  { title: 'Excel Reporting', text: 'Auto-syncing real-time dashboards replacing static data sheets.', reduction: 90 },
  { title: 'Manual CRM tracking', text: 'AI intent analysis and behavioral tagging for automated qualification.', reduction: 85 },
  { title: 'Human lead filtering', text: 'AI pre-qualifiers filtering out junk leads before they reach human reps.', reduction: 75 },
  { title: 'WA Counselling', text: 'Conversational AI handling 80% of routine counselling queries.', reduction: 80 },
  { title: 'PPC iteration loops', text: 'Creative intelligence engine generating and testing variants instantly.', reduction: 70 },
  { title: 'Manual SEO blogs', text: 'High-authority, industry-specific AI content pipeline.', reduction: 65 },
  { title: 'Retargeting chaos', text: 'Intent-triggered omnichannel sequences across all ad platforms.', reduction: 85 },
  { title: 'Review Management', text: 'Automated outreach and sentiment-aware response drafting.', reduction: 95 },
  { title: 'Call center ops', text: 'AI Voice agents handling initial outreach and visit confirmations.', reduction: 80 },
];

export const ReplacementsGrid: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6" id="solution">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl font-black mb-4 uppercase tracking-tight">The Replacements</h2>
        <p className="text-gray-400">AstramX.ai is not another tool to add to your stack. It is the infrastructure that replaces your stack.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REPLACEMENTS.map((item, i) => (
          <div key={i} className="group p-8 glass-card rounded-3xl border-white/5 hover:border-purple-500/30 transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-purple-500">-{item.reduction}%</div>
                <div className="text-[10px] uppercase font-bold text-gray-500">Workload</div>
              </div>
            </div>
            <h3 className="text-xl font-display font-black mb-3">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
