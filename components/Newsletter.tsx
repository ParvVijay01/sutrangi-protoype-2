
import React, { useState } from 'react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section className="py-32 lg:py-48 bg-charcoal">
      <div className="max-w-4xl mx-auto text-center px-6 space-y-12">
        <h2 className="text-4xl md:text-5xl text-white font-display">Join the Inner Circle</h2>
        <p className="text-slate-400 text-sm font-light tracking-wide italic">
          Curated updates from the atelier, delivered with discretion.
        </p>
        
        {subscribed ? (
          <div className="animate-fade-in text-champagne text-[11px] uppercase tracking-ultra">
            Welcome to the Sutrangi legacy.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row border-b border-white/20 pb-4 max-w-xl mx-auto gap-4">
            <input 
              className="bg-transparent border-none text-white focus:ring-0 flex-1 placeholder:text-white/20 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-ultra text-sm" 
              placeholder="Email Address" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button 
              className="text-champagne text-[10px] uppercase tracking-ultra px-4 hover:text-white transition-colors" 
              type="submit"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
