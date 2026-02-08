
import React from 'react';
import { Product } from '../types';

interface CollectionGridProps {
  products: Product[];
}

export const CollectionGrid: React.FC<CollectionGridProps> = ({ products }) => {
  return (
    <section className="bg-charcoal">
      <div className="flex flex-col lg:flex-row min-h-[90vh]">
        {products.map((product) => (
          <div 
            key={product.id}
            className="flex-1 relative group overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5 cursor-pointer h-[50vh] lg:h-auto"
          >
            <img 
              alt={product.name} 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1.5s] brightness-50 group-hover:brightness-90" 
              src={product.image} 
            />
            <div className="relative h-full flex flex-col justify-end p-8 lg:p-12 z-10 bg-gradient-to-t from-obsidian/60 to-transparent">
              <span className="text-champagne text-[10px] uppercase tracking-ultra mb-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                {product.category}
              </span>
              <h3 className="text-4xl md:text-5xl text-white mb-2 font-display">{product.name}</h3>
              <p className="text-xs text-white/40 tracking-editorial uppercase">{product.subtitle}</p>
              
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 hidden lg:block">
                 <button className="text-white text-[9px] tracking-ultra uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-obsidian transition-all">
                  View Detail
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
