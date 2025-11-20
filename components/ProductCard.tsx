import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenModal }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div 
      className="group relative flex flex-col cursor-pointer"
      onClick={() => onOpenModal(product)}
    >
      {/* Image Container - Rounded */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100 mb-4 rounded-2xl shadow-sm">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-110 group-hover:brightness-90"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center text-neutral-400 bg-neutral-200">
            <ImageOff size={24} className="mb-2 opacity-50" />
            <span className="text-[10px] uppercase tracking-widest px-4 text-center">Image Missing</span>
          </div>
        )}
        
        {/* Hover Badge */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
             <span className="bg-white text-neutral-900 text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                Quick Add
             </span>
        </div>

        {/* Low Stock Indicator */}
        {product.stock < 5 && product.stock > 0 && (
            <div className="absolute top-4 left-4 bg-red-500/90 text-white text-[9px] font-bold px-2 py-1 uppercase tracking-widest rounded-full">
                Last Pieces
            </div>
        )}
      </div>

      {/* Content - Clean & Minimal */}
      <div className="flex flex-col space-y-1 px-1">
        <div className="flex justify-between items-baseline">
            <h3 className="text-lg text-neutral-900 font-serif group-hover:text-primary-600 transition-colors duration-300">
            {product.name}
            </h3>
            <p className="text-sm font-serif italic text-neutral-600">
            {product.currency} {product.price.toLocaleString()}
            </p>
        </div>
        <p className="text-[10px] text-neutral-400 tracking-widest uppercase">
          {product.tags[0]}
        </p>
      </div>
    </div>
  );
};