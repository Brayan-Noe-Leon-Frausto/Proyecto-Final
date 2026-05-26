// src/hooks/useProducts.ts
import { useState, useCallback } from 'react';
import { Product, ProductFormData } from '@/types';
import { productService } from '@/services/productService';

interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: (search?: string, categoryId?: string) => Promise<void>;
  createProduct: (data: ProductFormData) => Promise<Product>;
  updateProduct: (id: string, data: Partial<ProductFormData>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;
  toggleStock: (id: string, inStock: boolean) => Promise<Product>;
}

export const useProducts = (): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async (search?: string, categoryId?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getAll(search, categoryId);
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'Error fetching products');
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = async (data: ProductFormData): Promise<Product> => {
    setLoading(true);
    setError(null);
    try {
      const newProduct = await productService.create(data);
      setProducts((prev) => [newProduct, ...prev]);
      return newProduct;
    } catch (err: any) {
      setError(err.message || 'Error creating product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id: string, data: Partial<ProductFormData>): Promise<Product> => {
    setLoading(true);
    setError(null);
    try {
      const updatedProduct = await productService.update(id, data);
      setProducts((prev) => prev.map(p => p.id === id ? updatedProduct : p));
      return updatedProduct;
    } catch (err: any) {
      setError(err.message || 'Error updating product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await productService.delete(id);
      setProducts((prev) => prev.filter(p => p.id !== id));
    } catch (err: any) {
      setError(err.message || 'Error deleting product');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const toggleStock = async (id: string, inStock: boolean): Promise<Product> => {
    setLoading(true);
    setError(null);
    try {
      const updatedProduct = await productService.toggleStock(id, inStock);
      setProducts((prev) => prev.map(p => p.id === id ? updatedProduct : p));
      return updatedProduct;
    } catch (err: any) {
      setError(err.message || 'Error updating stock');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleStock
  };
};