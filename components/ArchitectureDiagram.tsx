
import React from 'react';

export const ArchitectureDiagram: React.FC = () => {
  const nodes = [
    { label: 'Creative Engine', x: '50%', y: '10%' },
    { label: 'Landing Builder', x: '80%', y: '30%' },
    { label: 'Unified CRM', x: '50%', y: '50%', main: true },
    { label: 'AI Scoring', x: '20%', y: '30%' },
    { label: 'WhatsApp AI', x: '80%', y: '70%' },
    { label: 'Voice AI', x: '20%', y: '70%' },
    { label: 'War Dashboard', x: '50%', y: '90%' },
  ];

  return (
    <section className="py-24 bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-6">
          System Architecture
        </div>
        <h2 className="font-display text-4xl font-black mb-16">Closed-Loop Marketing Optimization</h2>
        
        <div className="relative w-full max-w-4xl mx-auto h-[600px] border border-white/5 rounded-[4rem] bg-dark-lighter/30 p-12 shadow-inner">
           {/* Connection Lines (Static for simplicity, can be dynamic SVG) */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
              <circle cx="50%" cy="50%" r="200" fill="none" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="50%" y1="10%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
              <line x1="80%" y1="30%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
              <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
              <line x1="80%" y1="70%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
              <line x1="20%" y1="70%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
              <line x1="50%" y1="90%" x2="50%" y2="50%" stroke="white" strokeWidth="2" />
           </svg>

           {nodes.map((node, i) => (
             <div 
               key={i} 
               className={`absolute transform -translate-x-1/2 -translate-y-1/2 px-6 py-3 rounded-2xl font-black text-sm tracking-tighter border shadow-xl transition-all duration-500 hover:scale-110 cursor-default
                 ${node.main ? 'bg-purple-600 border-purple-400 text-white z-20 scale-125' : 'glass-card border-white/10 text-gray-300 z-10'}`}
               style={{ left: node.x, top: node.y }}
             >
                {node.label}
             </div>
           ))}

           {/* Animated Pulse */}
           <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full animate-ping opacity-20"></div>
        </div>

        <p className="mt-12 text-gray-500 max-w-2xl mx-auto text-sm italic">
          Every interaction, from the creative hook to final reputation management, is processed through a single intelligence core, ensuring zero data loss and maximum conversion efficiency.
        </p>
      </div>
    </section>
  );
};
