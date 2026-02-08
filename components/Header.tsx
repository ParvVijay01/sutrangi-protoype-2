
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled, onMenuClick }) => {
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-6 flex items-center justify-between transition-all duration-700 ${
        isScrolled ? 'bg-obsidian/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-10">
        <button 
          onClick={onMenuClick}
          className="material-symbols-outlined text-white font-light text-2xl hover:text-champagne transition-colors"
        >
          menu
        </button>
        <nav className="hidden lg:flex items-center gap-8">
          <a className="text-[10px] tracking-ultra uppercase text-white hover:text-champagne transition-colors" href="#">Collection</a>
          <a className="text-[10px] tracking-ultra uppercase text-white hover:text-champagne transition-colors" href="#">Heritage</a>
          <a className="text-[10px] tracking-ultra uppercase text-white hover:text-champagne transition-colors" href="#">Atelier</a>
        </nav>
      </div>

      <a href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group">
        <span className="text-2xl lg:text-3xl tracking-[0.5em] font-display text-white uppercase font-light group-hover:tracking-[0.6em] transition-all duration-700">
          Sutrangi
        </span>
      </a>

      <div className="flex items-center gap-6 lg:gap-8">
        <button className="material-symbols-outlined text-white font-light text-xl hover:text-champagne transition-colors">search</button>
        <button className="material-symbols-outlined text-white font-light text-xl hover:text-champagne transition-colors">shopping_bag</button>
      </div>
    </header>
  );
};
