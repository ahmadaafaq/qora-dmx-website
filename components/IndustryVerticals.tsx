
import React from 'react';

const ALL_VERTICALS = [
  {
    title: 'Hospitals & Clinics',
    points: ['Lower Acquisition Cost', 'Auto Appt Follow-ups', 'Reputation/Review Boost'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Education Institutes',
    points: ['Zero Lead Leakage', 'Higher Conversion', 'Scalable Outbound'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Real Estate',
    points: ['Instant Lead Response', 'Auto Site Visit Routing', 'Pre-Qualification AI'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'D2C Brands',
    points: ['Creative Speed', 'Smart Retargeting', 'Customer LTV Optimization'],
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'E-commerce & Retail',
    points: ['Dynamic Catalog Ads', 'Predictive Restocking', 'Checkout Recovery AI'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Restaurants',
    points: ['Local Search Dominance', 'AI Booking Desk', 'Automated Loyalty'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Finance & Insurance',
    points: ['Intelligent Risk Scoring', 'Policy Match Engine', 'High-Value Priority'],
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Professional Services',
    points: ['24/7 Inquiry Qual', 'Auto Billing Links', 'Service Reputation'],
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'Automobile Industry',
    points: ['Test Drive Booking AI', 'Inventory Matching', 'Service Reminder Flows'],
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=400&h=300&auto=format&fit=crop'
  },
  {
    title: 'IT and SAAS',
    points: ['Demo Automation', 'Trial-to-Paid Nurture', 'Behavioral Scoring'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&h=300&auto=format&fit=crop'
  },
];

const VerticalCard = ({ v }: { v: typeof ALL_VERTICALS[0] }) => (
  <div className="inline-flex flex-col shrink-0 w-[320px] rounded-[2rem] overflow-hidden glass-card border-white/5 group transition-all hover:border-purple-500/30">
    <div className="h-40 overflow-hidden relative">
      <img src={v.image} alt={v.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-40 group-hover:opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-[#12121a]/20 to-transparent"></div>
    </div>
    <div className="p-8 bg-[#12121a]/80 flex flex-col flex-grow">
      <h3 className="text-xl font-display font-black mb-4 text-white group-hover:text-purple-400 transition-colors">{v.title}</h3>
      <ul className="space-y-3">
        {v.points.map((p, pi) => (
          <li key={pi} className="text-xs text-gray-400 font-medium flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_5px_#a855f7]"></span>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-black text-purple-500 uppercase tracking-widest group-hover:translate-x-1 transition-transform cursor-pointer">
        View Strategy →
      </div>
    </div>
  </div>
);

export const IndustryVerticals: React.FC = () => {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 50s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 50s linear infinite;
        }
        .animate-scroll-left:hover, .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-widest mb-4">
            Pre-Configured Infrastructure
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-4">Vertical Specific Systems.</h2>
          <p className="text-gray-400 text-lg">
            We don't build generic tools. AstramX.ai understands the unique unit economics and customer lifecycles of your industry.
          </p>
        </div>
      </div>

      <div className="space-y-12">
        <div className="relative flex overflow-hidden mask-fade-edges">
          <div className="flex animate-scroll-left whitespace-nowrap gap-8 px-4">
            {[...ALL_VERTICALS, ...ALL_VERTICALS].map((v, i) => (
              <VerticalCard key={i} v={v} />
            ))}
          </div>
        </div>

        <div className="relative flex overflow-hidden mask-fade-edges">
          <div className="flex animate-scroll-right whitespace-nowrap gap-8 px-4">
            {[...ALL_VERTICALS, ...ALL_VERTICALS].reverse().map((v, i) => (
              <VerticalCard key={i} v={v} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .mask-fade-edges {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  );
};
