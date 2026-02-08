
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HeritageSection } from './components/HeritageSection';
import { CollectionGrid } from './components/CollectionGrid';
import { InvisibleArt } from './components/InvisibleArt';
import { BespokeVisualizer } from './components/BespokeVisualizer';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { HeritageConcierge } from './components/HeritageConcierge';
import { Product } from './types';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Majesty',
    subtitle: 'SILK AND GOLD ZARI',
    category: 'The Royal Edit',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEpVmBrL5frtRC6f9TAGxDOHEKyrnKPXy2EV89loD0DWLu7n8SgyVdXEMZHpI-wtcruFz8J2busH7HjyNvPpFkVHMrSn2jpEoMT3NePGtvBJn2FY4X7kR-ZHTHuYgOyF4YDwCdgeZlRqOXVi6WXNAe7rm4MiXizO_e5XOv6Wsyc3WoYf_eisgojJl4b3Jao9FDAeyfhpI01A2oIMqNxdVQbT8nhL6PWgOfCj-lwFdEZoK2N1ubIPs0XcukN-VIlCAId5u24y9LyPVB',
    price: '₹ 1,45,000',
    description: 'An ode to regal silhouettes, hand-woven with precision.'
  },
  {
    id: '2',
    name: 'Purity',
    subtitle: 'HAND-WOVEN IVORY',
    category: "The Weaver's Tale",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANfVYZhbvtqtg_LdCknH7PNvptVMGJef4PlTV5NrhMbtvCGv0ZsnJPGSX9uu2soK0IaFXuB7D1Y4TeMKJQPUn0qCeVNunxvAND5bPRcLsyigfJGgM2YmSp01rUj3mnlSkDkPuVY7wcF7UKtHgoheF9suUZdr1nV_pbyiCg63mmiw7bOBipp3UVAeIPWrcqqUfX10w07bGO4NrERyC6trTds0YbkfecjnIu4ruXwGhMaAtX_F26YSU81wRHzOyh1rMlXv8VoI3qM98_',
    price: '₹ 88,500',
    description: 'Minimalist grace meet ancestral craftsmanship.'
  },
  {
    id: '3',
    name: 'Eternal',
    subtitle: 'BESPOKE COUTURE',
    category: 'Bridal Artistry',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrWq282rHdUM4mGq-z25yaYyna2ZbLSggUBDVabWm3IwDUagn8RYjMCrVdfONyNn8LRfc8kNa-lK2nBj6YOGC1VV1dsENAeRwpDUH83uBiKqk5T4j9PeGEVmARSru8CPNV1hxI73gxYh4J03qwMXFVXP7uE4JW3oZchJYt1nFIjWLTVoYvnAm8c0g8MDeBDi2VkeJpg1204LG3YOiqFD3r0Mv3zBJ2Ae-7UMSKKO6cwEwv7tYem249ftaNlfTQasslpiMa9uCwliIX',
    price: '₹ 3,20,000',
    description: 'A masterpiece designed for a lifetime of memories.'
  }
];

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header 
        isScrolled={scrolled} 
        onMenuClick={() => setIsSidebarOpen(true)} 
      />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main>
        <Hero />
        <HeritageSection />
        <CollectionGrid products={PRODUCTS} />
        <BespokeVisualizer />
        <InvisibleArt />
        <Newsletter />
      </main>

      <Footer />
      
      <HeritageConcierge />
    </div>
  );
};

export default App;
