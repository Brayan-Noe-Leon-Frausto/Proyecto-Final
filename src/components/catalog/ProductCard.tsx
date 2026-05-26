// src/components/catalog/ProductCard.tsx
import React from 'react';
import { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';
import { Button } from '@/components/ui/Button';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full border border-gray-100">
      <div className="relative h-48 overflow-hidden bg-surface-light group">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x300/e7f3e8/2d6a4f?text=${encodeURIComponent(product.name)}`;
          }}
        />
        {product.category && (
          <div className="absolute top-2 left-2 z-10">
             <Badge variant="gray">{product.category.label}</Badge>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
            <span className="text-white font-bold px-3 py-1 bg-error rounded-md backdrop-blur-sm shadow-sm">
              Agotado
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-display font-bold text-lg text-dark line-clamp-2 leading-tight mb-2">
          {product.name}
        </h3>
        
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="mt-auto pt-2 border-t border-gray-50">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="block text-xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
              <span className="text-xs text-gray-400 block">{product.unit}</span>
            </div>
          </div>
          
          <Button 
            fullWidth 
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            className="flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} />
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
};