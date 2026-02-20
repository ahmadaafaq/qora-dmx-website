
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-ping"></span>
            <span className="text-xs font-bold tracking-widest text-purple-400 uppercase">New Era of Marketing</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-black leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
            Replace 70% of Manual <br/> 
            <span className="text-purple-500">Digital Marketing</span> <br/>
            With AI Infrastructure.
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0">
            AstramX.ai transforms fragmented marketing tools, manual teams, and Excel chaos into a single AI-powered <span className="text-white font-semibold">Digital Marketing Operating System.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-purple-500/25">
              BOOK DEMO
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 backdrop-blur-xl">
              SEE ROI IMPACT
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="text-xs uppercase tracking-widest font-bold">Trusted by Enterprise Teams</div>
            {/* Logos Placeholder */}
            <div className="flex gap-4">
              <div className="h-6 w-20 bg-white/20 rounded"></div>
              <div className="h-6 w-20 bg-white/20 rounded"></div>
              <div className="h-6 w-20 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block">
            {/* Abstract UI representation */}
          <div className="relative w-full aspect-square animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-full blur-3xl opacity-20"></div>
            <div className="relative z-10 w-full h-full glass-card rounded-3xl border border-white/10 p-4 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }}></div>
                
                {/* Central AI Node */}
                <div className="relative w-32 h-32 bg-purple-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(168,85,247,0.5)] z-20">
                   <div className="w-16 h-16 bg-white rounded-full mix-blend-overlay animate-ping opacity-20"></div>
                   <span className="font-display font-black text-4xl text-white">X</span>
                </div>

                {/* Satellite Nodes */}
                {[
                  { label: 'CRM', angle: 0 },
                  { label: 'Ads', angle: 45 },
                  { label: 'Voice', angle: 90 },
                  { label: 'SEO', angle: 135 },
                  { label: 'ROI', angle: 180 },
                  { label: 'Leads', angle: 225 },
                  { label: 'WA', angle: 270 },
                  { label: 'Social', angle: 315 },
                ].map((node, i) => {
                  const x = Math.cos((node.angle * Math.PI) / 180) * 160;
                  const y = Math.sin((node.angle * Math.PI) / 180) * 160;
                  return (
                    <div 
                      key={i}
                      className="absolute w-16 h-16 glass-card rounded-2xl flex items-center justify-center text-[10px] font-black tracking-tighter text-gray-300 border border-white/20 z-10"
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                      {node.label}
                    </div>
                  );
                })}

                {/* Connecting Lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                  <circle cx="50%" cy="50%" r="160" fill="none" stroke="white" strokeDasharray="4 4" />
                </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
