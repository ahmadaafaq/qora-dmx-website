
import React from 'react';

const FEATURES = [
  {
    title: 'Paid Ads Reinvented',
    desc: 'AI generates hooks, creatives, and headlines. Auto A/B testing with creative performance scoring.',
    stats: '60% lower production cost',
    color: 'from-purple-500 to-blue-500',
    icon: '🎯'
  },
  {
    title: 'Landing Pages Reinvented',
    desc: 'Template-based auto generation with industry-config. Dynamic personalization and auto pixel injection.',
    stats: 'Instant Deployment',
    color: 'from-blue-500 to-cyan-500',
    icon: '📄'
  },
  {
    title: 'Lead Qual Reinvented',
    desc: 'AI intent analysis, budget sensitivity detection, and drop-off prediction. Auto routing to closers.',
    stats: '85% Qualification Accuracy',
    color: 'from-cyan-500 to-emerald-500',
    icon: '⚡'
  },
  {
    title: 'Voice Follow-ups',
    desc: 'AI calling hot leads for visit confirmations and reminders. Missed call recovery automated.',
    stats: '90% Cost Saving vs Human Caller',
    color: 'from-purple-600 to-pink-500',
    icon: '📞'
  }
];

export const FeaturesReinvented: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-black mb-8 leading-tight">
              Every Marketing Function <br/>
              <span className="text-purple-500">Reinvented</span> From Scratch.
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              We didn't just add AI to existing processes. We rebuilt the entire execution layer using autonomous infrastructure that thinks and learns.
            </p>
            
            <div className="space-y-6">
              {FEATURES.map((feature, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className={`w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl shadow-lg shadow-purple-500/10`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-black mb-1 group-hover:text-purple-400 transition-colors">{feature.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-2">{feature.desc}</p>
                    <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                      {feature.stats}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-[100px] opacity-30"></div>
            <div className="relative glass-card rounded-[3rem] p-4 border-white/10 rotate-2 overflow-hidden shadow-2xl">
               <div className="bg-dark/80 rounded-[2.5rem] p-8 aspect-[4/5] flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full"></div>
                    <div className="flex gap-2">
                       <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                       <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                       <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Chat UI Mockup */}
                  <div className="space-y-4">
                    <div className="glass-card p-4 rounded-2xl rounded-bl-none max-w-[80%] border-white/5">
                      <p className="text-xs text-gray-400">AI Assistant</p>
                      <p className="text-sm">Hello Sarah! I noticed you were looking at the 3BHK listings. Would you like to schedule a site visit for this Saturday?</p>
                    </div>
                    <div className="bg-purple-600 p-4 rounded-2xl rounded-br-none max-w-[80%] ml-auto">
                      <p className="text-sm font-medium">Yes, please! Saturday at 11 AM works.</p>
                    </div>
                    <div className="glass-card p-4 rounded-2xl rounded-bl-none max-w-[80%] border-white/5 border-purple-500/30">
                      <p className="text-sm italic animate-pulse">Confirmed! Adding to calendar. Sending brochure via WhatsApp now...</p>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center">
                    <div>
                        <div className="text-[10px] uppercase font-bold text-gray-500 mb-1">Lead Probability</div>
                        <div className="text-lg font-black text-emerald-400">94.2% HOT</div>
                    </div>
                    <div className="h-10 w-24 bg-emerald-400/20 rounded-lg flex items-center justify-center border border-emerald-400/20">
                        <div className="w-full h-1 bg-white/10 mx-2 rounded-full overflow-hidden">
                            <div className="w-[94%] h-full bg-emerald-400"></div>
                        </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
