
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const HeritageConcierge: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcription, setTranscription] = useState<string>('');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
  };

  const startSession = async () => {
    setIsConnecting(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    audioContextRef.current = inputAudioContext;
    outputAudioContextRef.current = outputAudioContext;

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setIsConnecting(false);
          setIsActive(true);
          
          const source = inputAudioContext.createMediaStreamSource(stream);
          const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
          
          scriptProcessor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) {
              int16[i] = inputData[i] * 32768;
            }
            const pcmBlob = {
              data: encode(new Uint8Array(int16.buffer)),
              mimeType: 'audio/pcm;rate=16000',
            };
            
            sessionPromise.then(session => {
              session.sendRealtimeInput({ media: pcmBlob });
            });
          };
          
          source.connect(scriptProcessor);
          scriptProcessor.connect(inputAudioContext.destination);
        },
        onmessage: async (message: any) => {
          if (message.serverContent?.outputTranscription) {
            setTranscription(prev => prev + ' ' + message.serverContent.outputTranscription.text);
          }

          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
          if (base64Audio) {
            const ctx = outputAudioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            
            const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(ctx.destination);
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += audioBuffer.duration;
            sourcesRef.current.add(source);
            source.onended = () => sourcesRef.current.delete(source);
          }

          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => s.stop());
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onclose: () => stopSession(),
        onerror: (e) => {
          console.error("Live API Error", e);
          stopSession();
        },
      },
      config: {
        responseModalities: [Modality.AUDIO],
        outputAudioTranscription: {},
        systemInstruction: "You are the Head Artisan of Sutrangi. You speak with wisdom, elegance, and poetic grace about Indian heritage textiles. Your goal is to guide the user through choices of silks, weaves, and embroidery. Keep your responses human-like and atmospheric.",
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
        },
      }
    });

    sessionRef.current = await sessionPromise;
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {isActive && (
        <div className="w-80 sm:w-96 bg-obsidian/80 backdrop-blur-3xl border border-champagne/20 rounded-xl p-8 shadow-2xl animate-slide-up space-y-6">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-champagne animate-pulse"></div>
                <span className="text-[10px] tracking-ultra text-champagne uppercase">Live Consultation</span>
             </div>
             <button onClick={stopSession} className="material-symbols-outlined text-white/40 hover:text-white transition-colors">close</button>
          </div>

          <div className="flex flex-col items-center py-10 space-y-8">
             <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 border border-champagne/30 rounded-full animate-pulse-slow"></div>
                <div className="absolute inset-2 border border-champagne/10 rounded-full animate-ping"></div>
                <span className="material-symbols-outlined text-4xl text-champagne font-light">mic</span>
             </div>
             <p className="text-center text-sm font-display italic text-slate-300">
                "The artisan is listening... <br/> Speak of your desires."
             </p>
          </div>

          <div className="max-h-24 overflow-y-auto hide-scrollbar">
             <p className="text-[10px] uppercase tracking-editorial text-slate-500 text-center leading-relaxed">
                {transcription || "Your conversation will appear here..."}
             </p>
          </div>
        </div>
      )}

      <button 
        onClick={isActive ? stopSession : startSession}
        disabled={isConnecting}
        className={`group flex items-center gap-4 px-8 py-5 rounded-full border transition-all duration-700 shadow-2xl ${
          isActive 
            ? 'bg-primary border-primary text-white' 
            : 'bg-obsidian/90 backdrop-blur-xl border-champagne/30 text-white hover:border-champagne'
        }`}
      >
        {isConnecting ? (
          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
        ) : (
          <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
            {isActive ? 'mic_off' : 'stylus_note'}
          </span>
        )}
        <span className="text-[10px] tracking-ultra uppercase font-medium">
          {isConnecting ? 'Opening Archives...' : (isActive ? 'End Consultation' : 'Artisan Concierge')}
        </span>
      </button>
    </div>
  );
};
