// src/components/admin/ProductForm.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Product, ProductFormData, Category } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Upload, X, ImageIcon } from 'lucide-react';
import { productService } from '@/services/productService';

interface ProductFormProps {
  initialData?: Product;
  categories: Category[];
  onSubmit: (data: ProductFormData) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

const defaultFormData: ProductFormData = {
  name: '',
  description: '',
  price: 0,
  categoryId: '',
  imageUrl: '',
  unit: 'por unidad',
  inStock: true,
};

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  categories,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const [formData, setFormData] = useState<ProductFormData>(defaultFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormData, string>>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        description: initialData.description,
        price: initialData.price,
        categoryId: initialData.categoryId || '',
        imageUrl: initialData.imageUrl,
        unit: initialData.unit,
        inStock: initialData.inStock,
      });
      setImagePreview(initialData.imageUrl);
    } else if (categories.length > 0) {
      setFormData(prev => ({ ...prev, categoryId: categories[0].id }));
    }
  }, [initialData, categories]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    
    if (errors[name as keyof ProductFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      if (errors.imageUrl) {
        setErrors((prev) => ({ ...prev, imageUrl: undefined }));
      }
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.description.trim()) newErrors.description = 'La descripción es requerida';
    if (formData.price <= 0) newErrors.price = 'El precio debe ser mayor a 0';
    if (!formData.categoryId) newErrors.categoryId = 'La categoría es requerida';
    if (!formData.imageUrl.trim() && !imageFile) newErrors.imageUrl = 'La imagen es requerida';
    if (!formData.unit.trim()) newErrors.unit = 'La unidad es requerida';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    let finalImageUrl = formData.imageUrl;

    try {
      if (imageFile) {
        setIsUploading(true);
        finalImageUrl = await productService.uploadImage(imageFile);
      }
      
      await onSubmit({ ...formData, imageUrl: finalImageUrl });
    } catch (error: any) {
      setErrors(prev => ({ ...prev, imageUrl: error.message }));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre del Producto"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        disabled={isLoading || isUploading}
      />

      <Textarea
        label="Descripción"
        name="description"
        value={formData.description}
        onChange={handleChange}
        error={errors.description}
        disabled={isLoading || isUploading}
        rows={3}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Precio (MXN)"
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={formData.price || ''}
          onChange={handleChange}
          error={errors.price}
          disabled={isLoading || isUploading}
        />

        <div className="w-full">
          <label className="block text-sm font-medium text-dark mb-1">
            Categoría
          </label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            disabled={isLoading || isUploading}
            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-white ${
              errors.categoryId ? 'border-error' : 'border-gray-300'
            }`}
          >
            <option value="" disabled>Selecciona una categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.label}</option>
            ))}
          </select>
          {errors.categoryId && <p className="mt-1 text-sm text-error">{errors.categoryId}</p>}
        </div>
      </div>

      <Input
        label="Unidad (ej. por bolsa, frasco 10ml)"
        name="unit"
        value={formData.unit}
        onChange={handleChange}
        error={errors.unit}
        disabled={isLoading || isUploading}
      />

      <div className="w-full">
        <label className="block text-sm font-medium text-dark mb-1">
          Imagen del Producto
        </label>
        <div 
          className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition-colors ${
            errors.imageUrl ? 'border-error bg-red-50' : 'border-gray-300 hover:border-primary'
          }`}
        >
          <div className="space-y-1 text-center">
            {imagePreview ? (
              <div className="relative inline-block">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="mx-auto h-32 w-32 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('');
                    setImageFile(null);
                    setFormData(prev => ({ ...prev, imageUrl: '' }));
                  }}
                  className="absolute -top-2 -right-2 bg-error text-white p-1 rounded-full shadow-md hover:bg-red-700"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-hover focus-within:outline-none"
                  >
                    <span>Sube un archivo</span>
                    <input 
                      id="file-upload" 
                      name="file-upload" 
                      type="file" 
                      className="sr-only" 
                      accept="image/*"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      disabled={isLoading || isUploading}
                    />
                  </label>
                  <p className="pl-1">o arrastra y suelta</p>
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, GIF hasta 10MB
                </p>
              </div>
            )}
          </div>
        </div>
        {errors.imageUrl && <p className="mt-1 text-sm text-error">{errors.imageUrl}</p>}
        {isUploading && (
          <div className="mt-2 flex items-center text-sm text-primary">
            <Upload size={16} className="animate-bounce mr-2" />
            Subiendo imagen...
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-2">
        <input
          type="checkbox"
          id="inStock"
          name="inStock"
          checked={formData.inStock}
          onChange={handleChange}
          disabled={isLoading || isUploading}
          className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
        />
        <label htmlFor="inStock" className="text-sm font-medium text-dark cursor-pointer">
          Producto en stock (disponible para venta)
        </label>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel} 
          disabled={isLoading || isUploading}
        >
          Cancelar
        </Button>
        <Button 
          type="submit" 
          isLoading={isLoading || isUploading}
        >
          {initialData ? 'Guardar Cambios' : 'Crear Producto'}
        </Button>
      </div>
    </form>
  );
};