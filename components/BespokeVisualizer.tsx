
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export const BespokeVisualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateBespokePiece = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `A hyper-realistic, high-fashion cinematic photo of a bespoke Indian couture garment. 
              The style is 'Quiet Luxury' with incredible detail on fabric texture (silk, velvet, or fine cotton). 
              Description: ${prompt}. 
              The lighting should be dramatic, like a Vogue editorial. 
              Minimalist background, museum-like quality.`,
            },
          ],
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64 = part.inlineData.data;
          setImage(`data:image/png;base64,${base64}`);
          break;
        }
      }
    } catch (err) {
      console.error(err);
      setError("The digital loom has encountered a snag. Please try a different description.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 lg:py-48 bg-obsidian border-t border-white/5 relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        <div className="lg:col-span-5 space-y-10 lg:pr-20">
          <div className="space-y-6">
            <span className="text-champagne text-[10px] uppercase tracking-ultra">The Digital Loom</span>
            <h2 className="text-5xl lg:text-7xl text-white">Visualize Your <br/> <span className="italic">Heirloom</span></h2>
          </div>
          
          <p className="text-slate-500 text-sm leading-loose font-light">
            Describe a garment that lives only in your imagination. Our artisans will translate your words into a visual tapestry of silk, zari, and soul.
          </p>

          <div className="space-y-6">
            <textarea 
              className="w-full bg-transparent border-b border-white/20 text-white focus:border-champagne focus:ring-0 text-sm py-4 resize-none transition-all placeholder:text-white/10"
              placeholder="e.g. A charcoal grey silk bandhgala with subtle hand-embroidered constellation patterns in silver thread..."
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            
            <button 
              onClick={generateBespokePiece}
              disabled={loading}
              className="group flex items-center gap-4 text-champagne text-[10px] uppercase tracking-ultra disabled:opacity-30"
            >
              <span className="w-12 h-[1px] bg-champagne group-hover:w-20 transition-all"></span>
              {loading ? 'Interpreting the Thread...' : 'Begin Visualization'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="aspect-[16/9] bg-charcoal relative rounded-sm overflow-hidden cinematic-grain flex items-center justify-center border border-white/5 group">
            {loading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-obsidian/80 backdrop-blur-xl">
                <div className="w-16 h-[1px] bg-champagne animate-pulse-slow mb-4"></div>
                <p className="text-[9px] tracking-ultra text-champagne uppercase">Weaving Pixels</p>
              </div>
            )}
            
            {image ? (
              <img src={image} alt="Bespoke Visualization" className="w-full h-full object-cover animate-fade-in" />
            ) : (
              <div className="text-center space-y-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <span className="material-symbols-outlined text-6xl font-light text-white">architecture</span>
                <p className="text-[10px] tracking-ultra uppercase text-white">Awaiting Inspiration</p>
              </div>
            )}

            {error && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-red-950/40 border border-red-500/20 text-[10px] text-red-400 tracking-ultra uppercase">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
