
import React from 'react';

export const FutureSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-20"></div>
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
         <div className="grid lg:grid-cols-2 gap-20 items-center">
           <div>
             <h2 className="font-display text-4xl font-black mb-8">The Future of Marketing is Infrastructure, Not Execution.</h2>
             <div className="space-y-6">
               {[
                 { title: 'Service Execution → AI Infrastructure', desc: 'Stop paying for hours. Start paying for results driven by autonomous systems.' },
                 { title: 'Manual Teams → Autonomous Systems', desc: 'Scale your revenue without scaling your headcount linearly.' },
                 { title: 'Campaign Management → Operating Systems', desc: 'Shift from tweaking knobs to managing a holistic growth engine.' }
               ].map((item, i) => (
                 <div key={i} className="border-l-4 border-purple-500 pl-6 py-2">
                   <h3 className="text-xl font-display font-black mb-2">{item.title}</h3>
                   <p className="text-gray-400 text-sm">{item.desc}</p>
                 </div>
               ))}
             </div>
           </div>

           <div className="glass-card p-10 rounded-[3rem] border-white/10 relative">
             <div className="absolute -top-6 -left-6 w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center text-3xl font-black italic shadow-2xl">!</div>
             <p className="text-2xl font-display font-black mb-6 leading-relaxed">
               "Agencies that do not automate will become commodities. Agencies that become infrastructure operators will own the market."
             </p>
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full"></div>
                <div>
                  <div className="font-bold">Team AstramX</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Visionaries in AI Growth</div>
                </div>
             </div>
           </div>
         </div>

         <div className="mt-24 text-center">
            <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500">
              <div className="bg-dark px-12 py-16 rounded-xl">
                 <h3 className="text-4xl md:text-6xl font-display font-black mb-8 leading-tight">
                    Ready to upgrade your <br/>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">Marketing Infrastructure?</span>
                 </h3>
                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="px-10 py-5 bg-white text-dark font-black rounded-2xl hover:bg-gray-200 transition-all text-lg">
                      SCHEDULE DEMO
                    </button>
                    <button className="px-10 py-5 bg-purple-600 text-white font-black rounded-2xl hover:bg-purple-500 transition-all text-lg">
                      BECOME A PARTNER
                    </button>
                 </div>
              </div>
            </div>
         </div>
       </div>
    </section>
  );
};
