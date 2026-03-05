
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AIGeneratedWorker from './AIGeneratedWorker';

const Hero: React.FC = () => {
  const { user } = useAuth();

  return (
    <section className="relative pt-32 pb-20 lg:pt-56 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="text-left animate-reveal">
            <div className="inline-flex items-center space-x-3 px-4 py-2 mb-8 bg-black dark:bg-white rounded-full transition-transform hover:-translate-y-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.2em] text-white dark:text-black uppercase">
                Active in 24 Suburbs
              </span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black text-black dark:text-white leading-[0.85] tracking-tighter mb-10 uppercase">
              WORK<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-silver-dark dark:from-silver dark:to-gray-600">UNBOUND.</span>
            </h1>
            
            <p className="max-w-xl text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-14 leading-tight font-medium">
              Harare's premier gig network for high-density talent. We don't just find jobs, we build economies. <span className="text-black dark:text-white font-bold italic">Rese Rese RR.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-5 sm:space-y-0 sm:space-x-6">
              <Link
                to={user?.role === 'poster' ? '/poster/post-task' : '/signup'}
                className="group w-full sm:w-auto px-12 py-6 bg-black dark:bg-white text-white dark:text-black font-black rounded-full hover:scale-105 transition-all text-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(255,255,255,0.05)] flex items-center justify-center space-x-3"
              >
                <span>POST A TASK</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              <Link
                to={user?.role === 'pro' ? '/pro/find-work' : '/signup'}
                className="w-full sm:w-auto px-12 py-6 bg-transparent text-black dark:text-white border-4 border-black dark:border-white font-black rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all text-xl text-center"
              >
                JOIN AS PRO
              </Link>
            </div>
            
            <div className="mt-16 flex items-center space-x-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white dark:border-black" alt="Pro" />
                ))}
              </div>
              <p className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                <span className="text-black dark:text-white">5,000+</span> Verified Workers
              </p>
            </div>
          </div>

          <div className="relative animate-float delay-300">
             <AIGeneratedWorker />
             
             {/* Retro Labels */}
             <div className="absolute -top-10 -left-10 p-6 bg-cream-50 dark:bg-gray-900 border-2 border-black dark:border-white rounded-2xl shadow-xl rotate-[-12deg] hidden md:block">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Status</p>
                <p className="text-xl font-black text-black dark:text-white leading-none">READY TO WORK</p>
             </div>
             
             <div className="absolute -bottom-10 -right-10 p-6 bg-black dark:bg-white text-white dark:text-black border-2 border-white dark:border-black rounded-2xl shadow-xl rotate-[6deg] hidden md:block">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1">Location</p>
                <p className="text-xl font-black leading-none">HARARE CENTRAL</p>
             </div>
          </div>
        </div>
      </div>
      
      {/* Infinite Marquee */}
      <div className="mt-32 py-8 bg-black dark:bg-white border-y-4 border-black dark:border-white overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center space-x-12 px-6">
              <span className="text-4xl font-black text-white dark:text-black uppercase tracking-tighter">MBARE HUSTLE</span>
              <span className="w-3 h-3 bg-silver rounded-full" />
              <span className="text-4xl font-black text-white dark:text-black uppercase tracking-tighter">BUDIRIRO PRIDE</span>
              <span className="w-3 h-3 bg-silver rounded-full" />
              <span className="text-4xl font-black text-white dark:text-black uppercase tracking-tighter">HIGHFIELD SKILLS</span>
              <span className="w-3 h-3 bg-silver rounded-full" />
              <span className="text-4xl font-black text-white dark:text-black uppercase tracking-tighter">CHITUNGWIZA FLOW</span>
              <span className="w-3 h-3 bg-silver rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
