// src/pages/CatalogPage.tsx
import React, { useState, useEffect } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { SearchBar } from '@/components/catalog/SearchBar';
import { CategoryFilter } from '@/components/catalog/CategoryFilter';
import { ProductGrid } from '@/components/catalog/ProductGrid';
import { AlertCircle } from 'lucide-react';

const CatalogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  
  const { products, loading: productsLoading, error: productsError, fetchProducts } = useProducts();
  const { categories, loading: categoriesLoading, fetchCategories } = useCategories();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts(searchTerm, selectedCategoryId);
  }, [fetchProducts, searchTerm, selectedCategoryId]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
          Catálogo de Productos
        </h1>
        <p className="text-gray-600 max-w-2xl text-lg">
          Encuentra el mejor alimento, accesorios y medicamentos para tu mascota con la calidad que nos respalda.
        </p>
      </div>

      {productsError && (
        <div className="mb-6 p-4 bg-red-50 text-error rounded-lg flex items-start gap-3 border border-red-100">
          <AlertCircle className="flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold">Error al cargar productos</h4>
            <p className="text-sm">{productsError}</p>
          </div>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <div className="w-full md:w-auto">
          <CategoryFilter 
            categories={categories}
            selectedCategoryId={selectedCategoryId} 
            onSelectCategory={setSelectedCategoryId} 
            isLoading={categoriesLoading}
          />
        </div>
      </div>

      {/* Results info */}
      {!productsLoading && !productsError && (
        <div className="mb-6 flex items-center justify-between text-sm text-gray-500">
          <p>
            Mostrando <span className="font-bold text-dark">{products.length}</span> resultados
          </p>
        </div>
      )}

      {/* Grid */}
      <ProductGrid products={products} isLoading={productsLoading} />
    </div>
  );
};

export default CatalogPage;