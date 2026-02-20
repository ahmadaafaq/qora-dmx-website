
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemVsSolution } from './components/ProblemVsSolution';
import { ReplacementsGrid } from './components/ReplacementsGrid';
import { FeaturesReinvented } from './components/FeaturesReinvented';
import { IndustryVerticals } from './components/IndustryVerticals';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { ROICalculator } from './components/ROICalculator';
import { FutureSection } from './components/FutureSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark text-white selection:bg-purple-500 selection:text-white">
      {/* Background Noise/Grid */}
      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      <div className="fixed inset-0 z-[-2] hero-mesh pointer-events-none"></div>

      <Navbar scrolled={scrolled} />
      
      <main>
        <Hero />
        <ProblemVsSolution />
        <ReplacementsGrid />
        <FeaturesReinvented />
        <IndustryVerticals />
        <ArchitectureDiagram />
        <ROICalculator />
        <FutureSection />
      </main>

      <Footer />
      
      {/* Sticky CTA for Mobile/Desktop */}
      <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-full font-bold shadow-2xl shadow-purple-500/20 flex items-center gap-2 group transform active:scale-95 transition-all">
          Book Demo
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
