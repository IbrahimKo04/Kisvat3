import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-24 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-24">
           
           {/* Brand Statement */}
           <div className="md:col-span-4">
              <h3 className="text-white font-serif text-2xl italic mb-6">Kiswat Creations</h3>
              <p className="text-sm leading-relaxed max-w-xs mb-8">
                 A sanctuary for modest elegance. Weaving heritage into contemporary lifestyles with uncompromising quality and grace.
              </p>
              <div className="flex space-x-6">
                 <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                 <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              </div>
           </div>

           {/* Spacer */}
           <div className="hidden md:block md:col-span-2"></div>

           {/* Links */}
           <div className="md:col-span-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Collection</h4>
              <ul className="space-y-4 text-sm">
                 <li><Link to="/products" className="hover:text-white transition-colors">All Objects</Link></li>
                 <li><Link to="/products?tag=exclusive%20ridas" className="hover:text-white transition-colors">Exclusive Ridas</Link></li>
                 <li><Link to="/products?tag=bridal" className="hover:text-white transition-colors">Bridal Atelier</Link></li>
                 <li><Link to="/products?tag=gifts" className="hover:text-white transition-colors">Gifts & Scents</Link></li>
              </ul>
           </div>

           <div className="md:col-span-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Company</h4>
              <ul className="space-y-4 text-sm">
                 <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                 <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                 <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                 <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
              </ul>
           </div>

           <div className="md:col-span-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-8">Visit</h4>
              <address className="not-italic text-sm leading-relaxed">
                 123 Market Street<br/>
                 Bohra Bazar, Mumbai<br/>
                 Maharashtra 400001
              </address>
              <p className="text-sm mt-4">+91 98765 43210</p>
           </div>
        </div>

        {/* Big Watermark */}
        <div className="border-t border-neutral-800 pt-12 flex flex-col md:flex-row justify-between items-end">
           <p className="text-xs uppercase tracking-widest">&copy; {new Date().getFullYear()} Kiswat Creations</p>
           <h1 className="hidden md:block text-[10vw] leading-none font-serif text-neutral-800 font-bold opacity-30 select-none pointer-events-none -mb-10">
              KISWAT
           </h1>
        </div>
      </div>
    </footer>
  );
};