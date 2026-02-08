
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-end overflow-hidden cinematic-grain">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 hero-gradient z-10"></div>
        <div 
          className="w-full h-full bg-cover bg-center animate-fade-in" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCO8C8Gw6S6A-BBhvXD17F1H7odp_NkWlr5oyAwkwAniZ5yk6j8yQFXi8GJjSNa2z9H9ggrvzIqoEKYFmzjQEA054tPGdUHou2ozZg0DjAgipTvU31V7ruhOdgFB1Ue7muqXK_xfcJDPEO0nxKv_M4jDESW8ipC0Cpf0thIYfFyAp2cdmE0_7zM8NoFjEJumNbe4iXwqj_6w6TJcWD5Q2YnRxoygi-axG-xwf3l42Ox7tKhc0pLvtZCLpTambcrdtBFSCCNsxs3MpbA')" 
          }}
        ></div>
      </div>

      <div className="relative z-20 w-full px-6 lg:px-12 pb-20 md:pb-32 grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-8 animate-slide-up">
          <span className="text-champagne text-[10px] uppercase tracking-ultra mb-6 block opacity-80">A Symphony of Silks</span>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] text-white -ml-2 mb-10">
            Quiet <br/> <span className="italic font-light">Opulence</span>
          </h1>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 lg:gap-12">
            <button className="group flex items-center gap-4 text-white text-[10px] uppercase tracking-ultra">
              <span className="w-12 h-[1px] bg-champagne group-hover:w-20 transition-all duration-500"></span>
              Explore the Edit
            </button>
            <button className="group flex items-center gap-4 text-white text-[10px] uppercase tracking-ultra">
              <span className="material-symbols-outlined text-xl font-light">play_arrow</span>
              The Film
            </button>
          </div>
        </div>
      </div>

      <div className="absolute right-12 bottom-24 hidden lg:block vertical-text animate-fade-in delay-500">
        <p className="text-[10px] text-white/40 tracking-ultra uppercase">Autumn / Winter Series MMXXIV</p>
      </div>
    </section>
  );
};
