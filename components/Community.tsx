
import React from 'react';
import { MapPin, TrendingUp, Heart, Globe } from 'lucide-react';

const stats = [
  { icon: <MapPin className="text-black dark:text-white" />, val: "24", label: "Suburbs" },
  { icon: <TrendingUp className="text-black dark:text-white" />, val: "$3M+", label: "Turnover" },
  { icon: <Globe className="text-black dark:text-white" />, val: "10k+", label: "Users" },
];

const Community: React.FC = () => {
  return (
    <section id="community" className="py-32 bg-white dark:bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 reveal-on-scroll">
            <h2 className="text-6xl md:text-8xl font-black text-black dark:text-white mb-10 tracking-tighter leading-none uppercase">
              THE HEART<br />
              <span className="text-silver">OF HARARE.</span>
            </h2>
            <p className="text-2xl text-gray-600 dark:text-gray-400 mb-12 leading-tight font-medium">
              We're not just a platform; we're the digital infrastructure for the Zimbabwean hustle. From Mbare Musika to Chitungwiza Unit L.
            </p>
            
            <div className="grid grid-cols-3 gap-8 p-10 bg-gray-50 dark:bg-gray-900 border-4 border-black dark:border-white rounded-[2rem] shadow-[15px_15px_0px_rgba(0,0,0,0.1)]">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <div className="text-4xl font-black text-black dark:text-white mb-2">{stat.val}</div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative reveal-on-scroll delay-200">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=800" 
                alt="Harare Street" 
                className="rounded-[3rem] border-4 border-black dark:border-white shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-silver/20 rounded-full blur-3xl -z-10" />
            </div>
            
            {/* Retro Stamp */}
            <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-black dark:border-white rounded-full flex items-center justify-center bg-white dark:bg-black rotate-12 animate-pulse-slow">
              <span className="text-center font-black text-xs uppercase tracking-widest leading-tight p-4">
                AUTHENTIC<br />HARARE<br />STREETS
              </span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Community;
