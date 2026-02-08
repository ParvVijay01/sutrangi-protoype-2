
import React from 'react';

export const InvisibleArt: React.FC = () => {
  const steps = [
    {
      id: '01',
      title: 'SOURCING',
      description: 'Pure mulberry silks and organic cottons, selected for their tactile resonance and longevity.'
    },
    {
      id: '02',
      title: 'ARTISANRY',
      description: 'Master weavers in Benaras and Zardosi artists in Lucknow, collaborating on every piece.'
    },
    {
      id: '03',
      title: 'FINISHING',
      description: 'Hand-felled seams and meticulous edge finishes that ensure a garment lasts a lifetime.'
    }
  ];

  return (
    <section className="py-24 lg:py-40 bg-obsidian text-center px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16 lg:space-y-24">
        <div className="space-y-6 lg:space-y-8">
          <span className="text-champagne text-[10px] uppercase tracking-ultra">The Details</span>
          <h2 className="text-5xl md:text-7xl lg:text-9xl text-white">The Invisible Art</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {steps.map((step) => (
            <div key={step.id} className="space-y-6 group">
              <div className="text-champagne font-display text-3xl italic opacity-50 group-hover:opacity-100 transition-opacity duration-700">
                {step.id}
              </div>
              <h4 className="text-white text-[10px] uppercase tracking-ultra group-hover:text-champagne transition-colors">
                {step.title}
              </h4>
              <p className="text-slate-500 text-sm font-light leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden cinematic-grain brightness-75 rounded-sm">
          <img 
            alt="Atmospheric studio detail" 
            className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-110" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6zhA4mR4rULnyJnipqYv4UDAbid3BJvqPknmgN2gcjntNDQjyTUDoFJ5lwPO9d-K2wPYuFTHzjBjDnidMIcwQBezkeNpIOS5dwiIm0yRQy8wpk0qQy7I4DOn9e-23qYBw8uZyGeiZZcJp0-FLKgfPrpTfYNU9jZ8dViitALQP56A8JDAuBV4YRqGZ6dgB40tDruF6AueViCvzx4dpVwVAL5O8bHHWBXXyefuIlS2WB9g6Q5dfNuaSGxZvMzLmrA6ViI3-fAhaNYY0" 
          />
        </div>
      </div>
    </section>
  );
};
