import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

const LocalImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-400 p-4 text-center ${className}`}>
        <ImageOff size={24} className="mb-2 opacity-50"/>
        <span className="text-[10px] uppercase tracking-widest">Missing Image</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} />;
};

export const About: React.FC = () => {
  return (
    <div className="bg-neutral-50 min-h-screen pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24 animate-fade-up">
           <span className="text-primary-600 text-xs font-bold tracking-[0.3em] uppercase mb-6">The Atelier</span>
           <h1 className="font-serif text-6xl md:text-8xl text-neutral-900 mb-8">Heritage <span className="italic text-neutral-400">&</span> Craft</h1>
           <p className="max-w-xl text-neutral-600 text-lg leading-relaxed">
              We are not just creating clothing; we are curating a lifestyle of modest sophistication, rooted in tradition and elevated by design.
           </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
           
           {/* Sticky Image Left - Arch Shape */}
           <div className="lg:col-span-6 lg:sticky lg:top-32">
              <div className="aspect-[3/4] w-full overflow-hidden relative rounded-t-[10rem] rounded-b-3xl shadow-2xl">
                 <div className="absolute inset-0 border border-neutral-900/10 z-10 m-4 rounded-t-[9rem] rounded-b-2xl pointer-events-none"></div>
                 <LocalImage 
                    src="/images/about-hero.jpg" 
                    alt="Atelier" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                 />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mt-4 text-right">Fig 01. The Process</p>
           </div>

           {/* Text Content Right */}
           <div className="lg:col-span-5 lg:col-start-8 space-y-24">
              
              <div className="animate-fade-up delay-200">
                 <h2 className="font-serif text-4xl mb-6">The Beginning</h2>
                 <p className="text-neutral-600 leading-loose text-justify">
                    <span className="text-5xl float-left mr-3 font-serif text-neutral-900 leading-[0.8]">F</span>ounded with a quiet passion for elegance, Kiswat Creations began as a small endeavor to provide the Dawoodi Bohra community with textiles that spoke a different language—one of quality, subtlety, and art. We felt that the market was flooded with noise; we wanted to bring back the silence of true luxury.
                 </p>
              </div>

              <div className="animate-fade-up delay-300">
                 <div className="rounded-2xl overflow-hidden mb-6 shadow-lg">
                    <LocalImage src="/images/about-workshop.jpg" alt="Workshop" className="w-full aspect-video object-cover" />
                 </div>
                 <h2 className="font-serif text-4xl mb-6">Our Philosophy</h2>
                 <p className="text-neutral-600 leading-loose text-justify">
                    Every piece in our collection is hand-selected. We believe that what you wear is an expression of your identity. That’s why we prioritize breathability in our cottons, precision in our embroidery, and designs that balance the strict requirements of modesty with the fluidity of contemporary grace.
                 </p>
              </div>

              <div className="bg-white p-12 border border-neutral-100 shadow-sm animate-fade-up delay-500 rounded-2xl">
                 <h3 className="font-serif text-2xl mb-4 italic text-center">"Quality is never an accident; it is always the result of high intention, sincere effort, intelligent direction and skillful execution."</h3>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
};