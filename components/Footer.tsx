
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="font-display font-black text-xl italic">A</span>
              </div>
              <span className="font-display font-black text-2xl tracking-tighter">ASTRAMX.AI</span>
            </div>
            <p className="text-gray-500 max-w-sm">
              The AI-Powered Digital Marketing Operating System. Replacing manual execution with automated infrastructure for the modern enterprise.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white mb-6">Product</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Unified CRM</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">AI Creative Engine</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Voice Agents</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">War Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Partner Program</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Documentation</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <div className="text-xs text-gray-600 font-bold uppercase tracking-widest">
            © 2025 AstramX.ai Infrastructure. All Rights Reserved.
          </div>
          <div className="flex gap-6 text-xs text-gray-600 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
