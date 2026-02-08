
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 lg:py-32 px-6 lg:px-24 bg-obsidian border-t border-white/5">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <a className="inline-block mb-10" href="#">
            <span className="text-2xl lg:text-3xl tracking-[0.5em] font-display text-white uppercase font-light">Sutrangi</span>
          </a>
          <p className="text-slate-500 text-sm font-light leading-loose max-w-sm">
            Luxury is not found in the roar of a logo, but in the whisper of a stitch. Hand-crafted in the heart of the subcontinent.
          </p>
        </div>

        <div className="md:col-span-2 space-y-6">
          <h5 className="text-white text-[10px] uppercase tracking-ultra">Collections</h5>
          <ul className="space-y-4 text-[10px] tracking-editorial uppercase text-slate-500">
            <li><a className="hover:text-champagne transition-colors" href="#">Ready to Wear</a></li>
            <li><a className="hover:text-champagne transition-colors" href="#">Bridal</a></li>
            <li><a className="hover:text-champagne transition-colors" href="#">The Archive</a></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-6">
          <h5 className="text-white text-[10px] uppercase tracking-ultra">House</h5>
          <ul className="space-y-4 text-[10px] tracking-editorial uppercase text-slate-500">
            <li><a className="hover:text-champagne transition-colors" href="#">Story</a></li>
            <li><a className="hover:text-champagne transition-colors" href="#">Artisans</a></li>
            <li><a className="hover:text-champagne transition-colors" href="#">Contact</a></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-6">
          <h5 className="text-white text-[10px] uppercase tracking-ultra">Connect</h5>
          <div className="flex gap-8 text-slate-500">
            <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined text-xl">public</span></a>
            <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined text-xl">mail</span></a>
            <a className="hover:text-white transition-colors" href="#"><span className="material-symbols-outlined text-xl">alternate_email</span></a>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 lg:mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] text-slate-600 uppercase tracking-ultra">© 2024 Sutrangi. All Rights Reserved.</p>
        <p className="text-[9px] text-slate-600 uppercase tracking-ultra italic">Designed for Discretion</p>
      </div>
    </footer>
  );
};
