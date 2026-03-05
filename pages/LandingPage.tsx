import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Categories from '../components/Categories';
import Community from '../components/Community';
import AIEstimator from '../components/AIEstimator';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';

const LandingPage: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0a0a] text-white' : 'bg-cream-50 text-black'} selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black overflow-x-hidden`}
    >
      <CustomCursor />

      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-1 bg-black dark:bg-white z-[60] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <main className="relative">
        <Hero />
        <div className="space-y-0">
          <Features />
          <HowItWorks />
          <Categories />
          <AIEstimator />
          <Community />
        </div>
      </main>

      <Footer />

      {/* Retro Floating Badge */}
      <div className="fixed bottom-8 left-8 z-[50] hidden md:block">
        <div className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black font-black text-[10px] tracking-[0.3em] uppercase rounded-full border-2 border-white dark:border-black shadow-xl">
          RR v2.4 / LIVE
        </div>
      </div>

      {/* Floating CTA for Mobile */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full px-6">
        <Link
          to="/signup"
          className="w-full py-5 bg-black dark:bg-white text-white dark:text-black font-black rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center justify-center space-x-3 active:scale-95 transition-transform uppercase tracking-widest text-sm"
        >
          <span>Get Started</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
