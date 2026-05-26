// src/components/catalog/ProductGrid.tsx
import React from 'react';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { Spinner } from '@/components/ui/Spinner';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-12 bg-white rounded-xl border border-gray-100 text-center shadow-sm">
        <h3 className="text-xl text-gray-500 font-medium">No se encontraron productos.</h3>
        <p className="text-gray-400 mt-2">Intenta ajustar tu búsqueda o filtros.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};