
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2, DollarSign, Terminal } from 'lucide-react';

const AIEstimator: React.FC = () => {
  const [task, setTask] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const estimateTask = async () => {
    if (!task) return;
    setLoading(true);
    setResult(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Given the following task description for a gig work platform in Harare, Zimbabwe: "${task}". 
        Provide a short 2-sentence response suggesting: 
        1. The most appropriate Rese Rese category.
        2. A fair market price estimate in USD (Harare market rates).
        Keep it professional and helpful. Mention the specific suburb if mentioned in input.`,
        config: {
          temperature: 0.7,
        }
      });
      setResult(response.text || "SYSTEM ERROR: Estimation failed.");
    } catch (error) {
      console.error(error);
      setResult("SYSTEM ERROR: Connectivity lost. Please check local rates.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 bg-black dark:bg-black text-white relative overflow-hidden">
      {/* Decorative Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10" style={{backgroundSize: '100% 2px, 3px 100%'}} />
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-20">
        <div className="inline-flex items-center space-x-3 px-5 py-2 bg-gray-900 border border-gray-800 rounded-full mb-10 reveal-on-scroll">
          <Terminal className="w-4 h-4 text-silver" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-silver">Pricing Intelligence v2.0</span>
        </div>
        
        <h2 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter uppercase leading-none reveal-on-scroll">
          VALUATION<br />
          <span className="text-silver">ENGINE.</span>
        </h2>
        
        <p className="text-gray-400 text-xl mb-16 max-w-2xl mx-auto font-medium reveal-on-scroll">
          Enter your requirements. Get local market data in real-time.
        </p>
        
        <div className="relative max-w-2xl mx-auto mb-12 reveal-on-scroll">
          <div className="absolute left-8 top-1/2 -translate-y-1/2 text-silver">
             <DollarSign className="w-6 h-6" />
          </div>
          <input 
            type="text" 
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="e.g. Paint 3 rooms in Warren Park"
            className="w-full pl-20 pr-40 py-10 bg-gray-950 border-4 border-gray-800 rounded-full text-xl focus:outline-none focus:border-white transition-all placeholder:text-gray-700 font-bold"
            onKeyDown={(e) => e.key === 'Enter' && estimateTask()}
          />
          <button 
            onClick={estimateTask}
            disabled={loading}
            className="absolute right-4 top-4 bottom-4 px-10 bg-white text-black rounded-full font-black hover:bg-silver transition-all flex items-center disabled:opacity-50 text-lg shadow-xl"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'CALCULATE'}
          </button>
        </div>

        <div className="min-h-[200px] flex items-center justify-center reveal-on-scroll">
          {result && (
            <div className="w-full p-10 bg-gray-950 border-4 border-gray-800 rounded-[2rem] text-left relative overflow-hidden">
              <div className="flex items-center space-x-3 mb-6 border-b border-gray-800 pb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-4">output_log.txt</span>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <Sparkles className="w-8 h-8 text-white animate-pulse-slow" />
                </div>
                <div>
                  <h4 className="font-black text-white uppercase text-xs tracking-[0.3em] mb-4">Estimated Range</h4>
                  <p className="text-gray-300 leading-tight text-2xl font-medium font-mono">
                    {result}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIEstimator;
