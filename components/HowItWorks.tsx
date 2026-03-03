
import React from 'react';

const steps = [
  {
    num: "01",
    title: "REQUEST",
    desc: "Broadcast your need to the local community pool. Instant reach.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600"
  },
  {
    num: "02",
    title: "SELECT",
    desc: "Compare local pros by suburb rank and recent job history.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600"
  },
  {
    num: "03",
    title: "EXECUTE",
    desc: "Work gets done. Payment is released only when you're 100% happy.",
    img: "https://images.unsplash.com/photo-1541888941255-0816962f2a58?auto=format&fit=crop&q=80&w=600"
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-32 bg-white dark:bg-black border-y border-gray-100 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32 reveal-on-scroll">
          <h2 className="text-6xl md:text-8xl font-black text-black dark:text-white mb-8 tracking-tighter uppercase leading-none">
            THE SYSTEM.
          </h2>
          <div className="w-24 h-2 bg-black dark:bg-white mx-auto mb-10" />
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Engineered for speed and trust in the heart of Harare.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-4 border-black dark:border-white rounded-[3rem] overflow-hidden shadow-[20px_20px_0px_rgba(0,0,0,0.05)] dark:shadow-[20px_20px_0px_rgba(255,255,255,0.05)]">
          {steps.map((step, idx) => (
            <div key={idx} className={`group relative p-12 border-black dark:border-white reveal-on-scroll ${idx !== steps.length - 1 ? 'lg:border-r-4 border-b-4 lg:border-b-0' : ''}`}>
              <div className="mb-10 overflow-hidden rounded-2xl aspect-video relative border-2 border-black dark:border-white">
                <img 
                  src={step.img} 
                  alt={step.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-4xl font-black text-black dark:text-white uppercase tracking-tighter">{step.title}</h3>
                <span className="text-6xl font-black text-gray-100 dark:text-gray-800 group-hover:text-black dark:group-hover:text-white transition-colors duration-500">{step.num}</span>
              </div>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-tight font-medium mb-8">{step.desc}</p>
              
              <div className="w-12 h-1 bg-black dark:bg-white transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
