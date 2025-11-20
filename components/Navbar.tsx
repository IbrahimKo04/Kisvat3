import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { totalItems, dispatch } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setIsVisible(false); // Hide on scroll down
        } else {
          setIsVisible(true); // Show on scroll up
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Collection', path: '/products' },
    { name: 'Atelier', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-40 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${lastScrollY > 50 ? 'bg-white/90 backdrop-blur-md border-b border-neutral-100/50 py-4' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-[1600px] mx-auto px-6 sm:px-12">
          <div className="flex justify-between items-center">
            
            {/* Left: Menu (Desktop) */}
            <div className="hidden md:flex items-center gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-neutral-900 text-[11px] font-bold tracking-widest uppercase hover:text-primary-600 transition-colors cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Toggle */}
             <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="text-neutral-900 hover:text-primary-600 transition-colors cursor-pointer"
                >
                  {isMobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
                </button>
              </div>

            {/* Center: Logo */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer">
              <Link to="/" className="flex flex-col items-center group">
                {!logoError ? (
                  <img 
                    src="/images/logo.png" 
                    alt="Kiswat" 
                    className={`transition-all duration-500 ${lastScrollY > 50 ? 'h-8' : 'h-12'} w-auto object-contain group-hover:opacity-80`}
                    onError={() => setLogoError(true)}
                  />
                ) : (
                   <div className="flex flex-col items-center">
                      <span className={`font-serif font-bold tracking-wider transition-all duration-500 ${lastScrollY > 50 ? 'text-xl' : 'text-2xl'} text-neutral-900`}>
                        KISWAT
                      </span>
                   </div>
                )}
              </Link>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-8">
              <Link to="/products" className="text-neutral-900 hover:text-primary-600 transition-colors hidden sm:block cursor-pointer">
                <Search size={18} strokeWidth={1.5} />
              </Link>
              
              <button
                onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                className="relative text-neutral-900 hover:text-primary-600 transition-transform cursor-pointer group"
                aria-label="Open cart"
              >
                <div className="flex items-center gap-2">
                    <span className="hidden md:block text-[10px] font-bold tracking-widest uppercase group-hover:underline">Bag</span>
                    <ShoppingBag size={18} strokeWidth={1.5} />
                </div>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center h-3 w-3 text-[8px] font-medium text-white bg-primary-600 rounded-full">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#f8f8f8] flex flex-col justify-center items-center">
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link, idx) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-5xl font-serif italic text-neutral-900 hover:text-primary-600 transition-colors animate-fade-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {link.name}
              </Link>
            ))}
             <Link
                to="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-neutral-400 mt-8 animate-fade-up delay-500"
              >
                View Full Collection
              </Link>
          </div>
        </div>
      )}
    </>
  );
};