
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2, RefreshCcw } from 'lucide-react';

const AIGeneratedWorker: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const generateWorkerImage = async () => {
    setLoading(true);
    setError(false);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{
            text: "A professional and friendly African craftsman in Harare high-density suburb (like Mbare or Highfield), wearing a clean work uniform with 'RR' logo, holding a toolbox, studio lighting, cinematic style, vibrant atmosphere, hyper-realistic, 4k, smiling confidently."
          }]
        }
      });

      let foundImage = false;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          setImageUrl(`data:image/png;base64,${base64Data}`);
          foundImage = true;
          break;
        }
      }
      if (!foundImage) setError(true);
    } catch (err) {
      console.error("Image generation failed:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateWorkerImage();
  }, []);

  return (
    <div className="relative group overflow-hidden rounded-[3rem] bg-gray-100 dark:bg-gray-800 aspect-square flex items-center justify-center border-4 border-white dark:border-gray-900 shadow-2xl transition-transform hover:scale-[1.02] duration-500">
      {loading ? (
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-10 h-10 animate-spin text-black dark:text-white" />
          <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Generating Worker...</p>
        </div>
      ) : imageUrl ? (
        <>
          <img src={imageUrl} alt="AI Generated Worker" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
            <h4 className="text-white font-black text-2xl uppercase tracking-tighter">Verified Pro</h4>
            <p className="text-silver-light text-sm mb-4">Generated via Rese Rese Vision AI</p>
            <button 
              onClick={(e) => { e.stopPropagation(); generateWorkerImage(); }}
              className="w-fit p-3 bg-white text-black rounded-full hover:bg-silver transition-colors"
            >
              <RefreshCcw className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-6 right-6 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-[10px] text-white font-bold tracking-widest uppercase">
            RR AI Vision
          </div>
        </>
      ) : (
        <div className="text-center p-8">
          <p className="text-gray-400 mb-4">Could not load AI Vision.</p>
          <button onClick={generateWorkerImage} className="text-black dark:text-white underline font-bold">Try Again</button>
        </div>
      )}
    </div>
  );
};

export default AIGeneratedWorker;
