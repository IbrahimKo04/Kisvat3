import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ImageOff, ArrowDown } from 'lucide-react';
import { api } from '../services/api';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';

// Helper for fallback images
const LocalImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-neutral-200 text-neutral-400 p-4 text-center ${className}`}>
        <ImageOff size={24} className="mb-2 opacity-50"/>
        <span className="text-[8px] uppercase tracking-widest">Missing: {src.split('/').pop()}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} />;
};

export const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadFeatured = async () => {
      const all = await api.getProducts();
      setFeaturedProducts(all);
    };
    loadFeatured();
  }, []);

  // Horizontal scroll handler
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f8f8] overflow-x-hidden cursor-none-target">
      
      {/* HERO SECTION - Avant Garde */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-4">
        {/* Background Parallax Layer - Rounded Organic Shapes */}
        <div className="absolute inset-0 z-0 opacity-30 md:opacity-100">
           <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-neutral-200 overflow-hidden animate-[fadeUp_1.5s_ease-out_0.5s_forwards] opacity-0 shadow-2xl">
              <LocalImage src="/images/pearl-rida.jpg" alt="Abstract" className="w-full h-full object-cover grayscale contrast-125" />
           </div>
           <div className="absolute bottom-32 right-[10%] w-56 h-56 rounded-full bg-neutral-200 overflow-hidden animate-[fadeUp_1.5s_ease-out_0.8s_forwards] opacity-0 hidden md:block shadow-2xl">
              <LocalImage src="/images/blue-ohbat.jpg" alt="Abstract" className="w-full h-full object-cover grayscale contrast-125" />
           </div>
        </div>

        {/* Typography Centerpiece */}
        <div className="relative z-10 text-center mix-blend-multiply">
           <p className="text-xs md:text-sm font-bold tracking-[0.5em] uppercase mb-4 text-neutral-500 animate-fade-in">
              Est. Mumbai 2024
           </p>
           <h1 className="text-[12vw] leading-[0.8] font-serif font-normal text-neutral-900 tracking-tighter animate-fade-up">
              KISWAT
           </h1>
           <h1 className="text-[12vw] leading-[0.8] font-serif italic text-neutral-400 tracking-tighter animate-fade-up delay-100 ml-12 md:ml-24">
              CREATIONS
           </h1>
           
           <div className="mt-12 animate-fade-up delay-300 flex flex-col items-center">
              <Link 
                to="/products" 
                className="group relative inline-block overflow-hidden cursor-pointer rounded-full"
              >
                <span className="block px-8 py-3 text-xs font-bold tracking-widest uppercase border border-neutral-900 rounded-full group-hover:text-white group-hover:border-transparent transition-colors duration-300 relative z-10">
                  Discover Atelier
                </span>
                <div className="absolute inset-0 bg-neutral-900 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"></div>
              </Link>
           </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce duration-[2s]">
           <ArrowDown size={16} className="text-neutral-400" />
        </div>
      </section>

      {/* MANIFESTO - Scrolling Text */}
      <section className="py-24 bg-white border-y border-neutral-100 overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 text-center">
           <p className="text-2xl md:text-4xl font-serif leading-relaxed text-neutral-800">
             "We do not sell clothing; we curate <span className="italic text-secondary-600">identities</span>. 
             A silence amidst the noise. A return to the sacred art of modesty."
           </p>
           <div className="mt-12 w-px h-16 bg-neutral-200 mx-auto"></div>
        </div>
      </section>

      {/* HORIZONTAL GALLERY - High Fashion Style */}
      <section className="py-32 overflow-hidden">
         <div className="px-8 md:px-16 mb-12 flex justify-between items-end">
            <div>
               <span className="block text-[10px] font-bold tracking-widest uppercase text-neutral-400 mb-2">01 — Collection</span>
               <h2 className="text-4xl font-serif text-neutral-900">Selected Works</h2>
            </div>
            <button onClick={scrollRight} className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary-600 transition-colors cursor-pointer">
               Scroll <ArrowRight size={14} />
            </button>
         </div>

         {/* Horizontal Scroll Area */}
         <div 
           ref={scrollRef}
           className="flex gap-8 overflow-x-auto px-8 md:px-16 pb-12 horizontal-scroll-container snap-x snap-mandatory"
           style={{ scrollBehavior: 'smooth' }}
         >
            {featuredProducts.slice(0, 6).map((product) => (
               <div key={product.id} className="min-w-[300px] md:min-w-[400px] snap-center cursor-pointer group" onClick={() => setSelectedProduct(product)}>
                  <div className="aspect-[3/4] overflow-hidden relative bg-neutral-200 mb-6 rounded-2xl shadow-sm">
                     <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        <span className="bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">View</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-start px-2">
                     <div>
                        <h3 className="font-serif text-xl text-neutral-900">{product.name}</h3>
                        <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">{product.tags[0]}</p>
                     </div>
                     <p className="font-serif italic text-neutral-600">{product.currency} {product.price}</p>
                  </div>
               </div>
            ))}
            
            {/* "View All" Card */}
            <div className="min-w-[200px] flex items-center justify-center snap-center">
               <Link to="/products" className="group flex flex-col items-center gap-4 cursor-pointer">
                  <div className="w-20 h-20 rounded-full border border-neutral-300 flex items-center justify-center group-hover:scale-125 group-hover:bg-neutral-900 group-hover:border-neutral-900 transition-all duration-500">
                     <ArrowRight size={24} className="text-neutral-400 group-hover:text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase group-hover:underline">View All</span>
               </Link>
            </div>
         </div>
      </section>

      {/* FEATURED SPLIT SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
         <div className="relative bg-neutral-100 h-[60vh] lg:h-auto overflow-hidden group">
            <LocalImage src="/images/bridal-ivory.jpg" alt="Bridal" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 flex items-center justify-center">
               <Link to="/products?tag=bridal" className="bg-white/90 backdrop-blur px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white transition-all cursor-pointer transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 duration-500 rounded-full">
                  Bridal Atelier
               </Link>
            </div>
         </div>
         <div className="bg-neutral-900 text-white flex flex-col justify-center p-12 md:p-24">
            <span className="text-secondary-500 text-[10px] font-bold tracking-[0.3em] uppercase mb-8">02 — Craftsmanship</span>
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-none">
               Threads of <br/> <span className="italic text-neutral-500">Devotion</span>
            </h2>
            <p className="text-neutral-400 leading-loose max-w-md mb-12">
               Every piece is a testament to patience. Hand-embroidered motifs, pure silks, and designs that honor the lineage of the Dawoodi Bohra aesthetics while embracing modern comfort.
            </p>
            <Link to="/about" className="text-white border-b border-white pb-1 inline-block w-max text-xs font-bold uppercase tracking-widest hover:text-secondary-500 hover:border-secondary-500 transition-colors cursor-pointer">
               Read Our Story
            </Link>
         </div>
      </section>

      {/* OVERLAPPING IMAGES SECTION */}
      <section className="py-40 px-4 bg-[#f4f4f4]">
         <div className="max-w-6xl mx-auto relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
               <div className="md:col-span-5 z-10">
                  <h2 className="text-5xl md:text-6xl font-serif mb-6">The Gift of <span className="italic block text-neutral-500">Fragrance</span></h2>
                  <p className="text-neutral-600 mb-8 leading-relaxed">
                     Discover our exclusive range of Bukhoor and Oud. Scents that transform a house into a home, bringing tranquility to your daily rituals.
                  </p>
                  <Link to="/products?tag=gifts" className="inline-block px-8 py-3 bg-neutral-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-primary-600 transition-colors cursor-pointer rounded-full">
                     Shop Scents
                  </Link>
               </div>
               <div className="md:col-span-7 relative mt-12 md:mt-0">
                  {/* Rounded 3XL for extra smoothness */}
                  <div className="relative w-3/4 ml-auto z-10 aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                     <LocalImage src="/images/bukhoor-oud.jpg" alt="Bukhoor" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute top-1/2 -left-10 md:left-0 w-1/2 aspect-square z-20 transform -translate-y-1/2 border-8 border-[#f4f4f4] rounded-3xl overflow-hidden shadow-xl">
                     <LocalImage src="/images/gift-set.jpg" alt="Gift Set" className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>
         </div>
      </section>

      <ProductModal 
        isOpen={!!selectedProduct} 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
};