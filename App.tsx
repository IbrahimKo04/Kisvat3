import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

// Pages
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Checkout } from './pages/Checkout';
import { ThankYou } from './pages/ThankYou';

// --- UI Components (Internal) ---

const CustomCursor = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      const posX = e.clientX;
      const posY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${posX}px`;
        cursorDotRef.current.style.top = `${posY}px`;
      }
      
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.animate({
          left: `${posX}px`,
          top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
      }
    };

    const handleHover = () => {
      cursorOutlineRef.current?.classList.add('hovered');
    };
    
    const handleUnhover = () => {
      cursorOutlineRef.current?.classList.remove('hovered');
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Add listeners to interactable elements
    const interactables = document.querySelectorAll('a, button, input, .cursor-pointer');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    // Re-add listeners on DOM changes (basic observer)
    const observer = new MutationObserver(() => {
      const newInteractables = document.querySelectorAll('a, button, input, .cursor-pointer');
      newInteractables.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleUnhover);
        el.addEventListener('mouseenter', handleHover);
        el.addEventListener('mouseleave', handleUnhover);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      observer.disconnect();
    };
  }, []);

  // Only render on desktop
  if (typeof window !== 'undefined' && window.matchMedia("(pointer: coarse)").matches) {
    return null; 
  }

  return (
    <>
      <div ref={cursorDotRef} className="cursor-dot fixed pointer-events-none z-[9999] hidden md:block"></div>
      <div ref={cursorOutlineRef} className="cursor-outline fixed pointer-events-none z-[9999] hidden md:block"></div>
    </>
  );
};

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExit(true);
      setTimeout(onComplete, 800); // Wait for slide up animation
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (exit) {
    return (
      <div className="fixed inset-0 z-[100] bg-neutral-900 transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] -translate-y-full pointer-events-none"></div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-neutral-900 flex items-center justify-center text-white">
      <div className="overflow-hidden relative">
         <h1 className="text-4xl md:text-6xl font-serif italic tracking-widest animate-fade-up">
           KISWAT
         </h1>
         <div className="h-[1px] bg-secondary-500 w-0 animate-[reveal_1.5s_ease-in-out_forwards] mx-auto mt-4"></div>
      </div>
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <CartProvider>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <Router>
        <div className={`flex flex-col min-h-screen transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <ScrollToTop />
          <Navbar />
          <CartDrawer />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/thank-you" element={<ThankYou />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;