
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#0a0a0a] py-20 border-t border-gray-100 dark:border-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center rounded">
                <span className="text-white dark:text-black font-bold text-lg">RR</span>
              </div>
              <span className="text-xl font-black tracking-tighter text-black dark:text-white uppercase">Rese Rese</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
              Rese Rese RR is empowering Harare's workforce through technology. Bridging the gap between the suburb hustle and formal opportunities.
            </p>
            <div className="flex space-x-4">
              {['FB', 'TW', 'IG', 'LI'].map((s) => (
                <div key={s} className="w-10 h-10 bg-gray-50 dark:bg-gray-900 text-gray-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all font-bold text-xs">
                  {s}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-black dark:text-white mb-6 uppercase tracking-widest text-sm">Platform</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Find Work</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Post a Task</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Verification</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">RR Wallet</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-black dark:text-white mb-6 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Impact Stories</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-black dark:hover:text-white cursor-pointer transition-colors">Help Center</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-gray-50 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2024 Rese Rese RR. Harare, Zimbabwe.</p>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <span>Powered by Gemini AI</span>
            <span>Handcrafted in the Sunshine City</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
