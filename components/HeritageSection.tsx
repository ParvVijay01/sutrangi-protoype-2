
import React from 'react';

export const HeritageSection: React.FC = () => {
  return (
    <section className="py-24 lg:py-40 px-6 lg:px-24 bg-obsidian">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        <div className="lg:col-span-5 space-y-10 lg:space-y-12 order-2 lg:order-1">
          <div className="space-y-6">
            <span className="text-champagne-muted text-[10px] uppercase tracking-ultra">Chapter One</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl text-white leading-tight">The Heritage <br/> of the Stitch</h2>
          </div>
          
          <p className="text-xl md:text-2xl text-slate-400 font-display leading-relaxed font-light italic">
            "We believe in the luxury of time. Each garment is a silent narrative, woven through generations of hands that refuse to hurry."
          </p>

          <div className="space-y-8 text-slate-500 leading-loose text-sm font-light max-w-md">
            <p>Born in the quiet corridors of artisan villages, Sutrangi is an ode to the preservation of Indian couture. Our philosophy rests on 'Quiet Luxury'—where the value lies in the unseen precision of a single needle.</p>
            <p>By blending ancestral techniques with contemporary minimalist silhouettes, we create heirlooms meant to be felt before they are seen.</p>
          </div>

          <a className="inline-block text-champagne text-[10px] uppercase tracking-ultra border-b border-champagne/30 pb-2 hover:border-champagne transition-all" href="#">
            Read the Full Story
          </a>
        </div>

        <div className="lg:col-span-7 relative order-1 lg:order-2">
          <div className="aspect-[4/5] overflow-hidden cinematic-grain rounded-sm">
            <img 
              alt="Heritage craftsmanship" 
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 scale-100 hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApEtYFSilBtpMRfSJf05EksPx-iMaRmB_dRa73EgiSbMWLc06Dbz5K9IcEN38FtaN5Drl5exNiOkzSotE_w_VwtDkzL73CdmxVkksBlKXfq0eHwbicKtOEvljiNinQIx9jUUNy2NYL2chnwjRmQmlj-1qC-KOeACORk_7aZkE3APjTjsjp4XnQDm1A9E0sA0IJpdJ3A1NsNApPSCVxUxEoJqbmNz6MHMKREj1RDPMGloZSAllDiFLPsGfZokFfKtW4Gc-9PBqiuXFJ" 
            />
          </div>
          <div className="absolute -bottom-10 -left-6 lg:-bottom-12 lg:-left-12 w-48 h-64 lg:w-64 lg:h-80 hidden md:block border border-white/5 overflow-hidden rounded-sm shadow-2xl">
            <img 
              alt="Detail of fabric" 
              className="w-full h-full object-cover opacity-60" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo2lpmhF1V3oTI7KKtWnVGHB3LAV2j0MJVlLjpx-nmIwOvUbLdoiJFmwIqqCz_XJYM6RFX-N9dlGGMTfzJludcH457ZYIjslaqNvXFLQjRm0_cqqPhDHMfCJ24OWVCtaEqnUd0ufALTCUgFIvwGS6wzatHL8obiGEIxbzplWr1zqUGEZzMxAugL8Hnq6fACmyiveIP7Qbhv5vAOt_vyDnI1bqGDHmyQcaOoUbz6atjwrKrtI7we9EkOPGM7TJT0Kobx-Xd7IVMgSLG" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};
