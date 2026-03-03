
import React from 'react';
import { Hammer, Truck, Home, Cpu, Camera, Briefcase } from 'lucide-react';

const categories = [
  { icon: <Hammer />, name: "Handyman", count: "450+ Workers" },
  { icon: <Truck />, name: "Deliveries", count: "1.2k+ Workers" },
  { icon: <Home />, name: "House Cleaning", count: "800+ Workers" },
  { icon: <Cpu />, name: "Tech Support", count: "320+ Workers" },
  { icon: <Camera />, name: "Creative Gig", count: "150+ Workers" },
  { icon: <Briefcase />, name: "Errands", count: "2k+ Workers" },
];

const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-24 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-4 tracking-tighter uppercase">Our Services</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">Whatever you need, we have a local expert ready.</p>
          </div>
          <button className="hidden md:block px-8 py-3 bg-white dark:bg-gray-900 text-black dark:text-white border border-gray-200 dark:border-gray-800 rounded-full font-bold hover:bg-black hover:text-white transition-all">
            View All Categories
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 p-8 rounded-3xl flex items-center justify-between group cursor-pointer border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-gray-50 dark:bg-black rounded-2xl text-black dark:text-white group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                  {React.cloneElement(cat.icon as React.ReactElement, { size: 32 })}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-black dark:text-white uppercase tracking-tight">{cat.name}</h4>
                  <p className="text-sm text-gray-400">{cat.count}</p>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center dark:text-white">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
