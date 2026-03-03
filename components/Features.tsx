
import React from 'react';
import { Shield, Zap, Target, Users } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Instant Matching",
    description: "Our algorithm finds the nearest skilled person in your suburb within minutes."
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Trusted Locals",
    description: "Every RR worker is verified by their community. Safety first, always."
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Any Type of Work",
    description: "Cleaning, construction, tech repair, or grocery runs. If it's work, it's RR."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Community Driven",
    description: "Empowering our neighborhoods by keeping money within the local economy."
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-8 rounded-3xl bg-[#fcfcfc] dark:bg-gray-900 border border-transparent hover:border-black/5 dark:hover:border-white/10 transition-all hover:bg-white dark:hover:bg-black hover:shadow-2xl">
              <div className="mb-6 p-4 bg-white dark:bg-black rounded-2xl w-fit shadow-sm border border-gray-100 dark:border-gray-800 group-hover:scale-110 transition-transform dark:text-white">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-4">{feature.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
