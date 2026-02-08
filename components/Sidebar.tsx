
import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-obsidian/60 backdrop-blur-sm z-[60] transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Sidebar Content */}
      <div className={`fixed top-0 left-0 bottom-0 w-[80%] max-w-md bg-obsidian z-[70] border-r border-white/5 transition-transform duration-700 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-12 flex flex-col h-full">
          <div className="flex justify-between items-center mb-20">
            <span className="text-xl tracking-[0.4em] font-display text-white uppercase font-light">Sutrangi</span>
            <button onClick={onClose} className="material-symbols-outlined text-white text-2xl">close</button>
          </div>

          <nav className="flex flex-col gap-8">
            <div className="group">
               <span className="text-[10px] tracking-ultra text-champagne-muted uppercase mb-4 block">Shop</span>
               <ul className="space-y-4">
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Collections</a></li>
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Ready to Wear</a></li>
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Bespoke Couture</a></li>
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Bridal</a></li>
               </ul>
            </div>

            <div className="group mt-12">
               <span className="text-[10px] tracking-ultra text-champagne-muted uppercase mb-4 block">House</span>
               <ul className="space-y-4">
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Heritage Archive</a></li>
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">The Atelier</a></li>
                 <li><a href="#" className="text-2xl font-display text-white hover:italic transition-all">Sustainability</a></li>
               </ul>
            </div>
          </nav>

          <div className="mt-auto pt-12 border-t border-white/5">
             <div className="p-6 border border-white/5 bg-white/[0.02]">
                <h5 className="font-display italic text-lg text-white mb-4">"A garment is a memory woven in time."</h5>
                <button className="w-full py-4 border border-white/20 text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-obsidian transition-all">
                  Book Appointment
                </button>
              </div>
          </div>
        </div>
      </div>
    </>
  );
};
