// src/pages/AdminPage.tsx
import React, { useEffect, useState } from 'react';
import { Plus, RefreshCw, AlertCircle } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { Product, ProductFormData } from '@/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Toast, ToastType } from '@/components/ui/Toast';
import { Spinner } from '@/components/ui/Spinner';
import { ProductTable } from '@/components/admin/ProductTable';
import { ProductForm } from '@/components/admin/ProductForm';
import { DeleteConfirm } from '@/components/admin/DeleteConfirm';

const AdminPage: React.FC = () => {
  const { 
    products, 
    loading: productsLoading, 
    error: productsError, 
    fetchProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct, 
    toggleStock 
  } = useProducts();
  
  const { 
    categories, 
    loading: categoriesLoading,
    fetchCategories
  } = useCategories();

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Selected product state
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
  
  // Operation state
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Toast state
  const [toast, setToast] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [fetchCategories, fetchProducts]);

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  // Handlers for Form
  const handleOpenCreate = () => {
    setSelectedProduct(undefined);
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (formData: ProductFormData) => {
    setIsSubmitting(true);
    try {
      if (selectedProduct) {
        await updateProduct(selectedProduct.id, formData);
        showToast('Producto actualizado exitosamente', 'success');
      } else {
        await createProduct(formData);
        showToast('Producto creado exitosamente', 'success');
      }
      setIsFormModalOpen(false);
    } catch (err: any) {
      showToast(err.message || 'Error al guardar el producto', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handlers for Delete
  const handleOpenDelete = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;
    
    setIsSubmitting(true);
    try {
      await deleteProduct(selectedProduct.id);
      showToast('Producto eliminado exitosamente', 'success');
      setIsDeleteModalOpen(false);
    } catch (err: any) {
      showToast(err.message || 'Error al eliminar el producto', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler for Stock Toggle
  const handleToggleStock = async (id: string, currentStock: boolean) => {
    try {
      await toggleStock(id, !currentStock);
      showToast('Estado de inventario actualizado', 'success');
    } catch (err: any) {
      showToast(err.message || 'Error al actualizar inventario', 'error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-dark mb-2">
            Administración de Productos
          </h1>
          <p className="text-gray-600">
            Gestiona el inventario, actualiza precios y agrega nuevos productos al catálogo.
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => fetchProducts()} 
            disabled={productsLoading}
            title="Recargar datos"
          >
            <RefreshCw size={18} className={productsLoading ? 'animate-spin' : ''} />
          </Button>
          <Button onClick={handleOpenCreate} className="flex items-center gap-2">
            <Plus size={20} />
            Nuevo Producto
          </Button>
        </div>
      </div>

      {productsError && (
        <div className="mb-6 p-4 bg-red-50 text-error rounded-lg flex items-start gap-3 border border-red-100">
          <AlertCircle className="flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold">Error de conexión</h4>
            <p className="text-sm">{productsError}</p>
          </div>
        </div>
      )}

      {productsLoading && products.length === 0 ? (
        <div className="py-20 flex justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <ProductTable 
          products={products} 
          onEdit={handleOpenEdit} 
          onDelete={handleOpenDelete}
          onToggleStock={handleToggleStock}
        />
      )}

      {/* Form Modal */}
      <Modal 
        isOpen={isFormModalOpen} 
        onClose={() => !isSubmitting && setIsFormModalOpen(false)}
        title={selectedProduct ? "Editar Producto" : "Nuevo Producto"}
      >
        {categoriesLoading ? (
          <div className="py-12 flex justify-center"><Spinner /></div>
        ) : (
          <ProductForm
            initialData={selectedProduct}
            categories={categories}
            onSubmit={handleFormSubmit}
            onCancel={() => setIsFormModalOpen(false)}
            isLoading={isSubmitting}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirm
        isOpen={isDeleteModalOpen}
        onClose={() => !isSubmitting && setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        productName={selectedProduct?.name || ''}
        isLoading={isSubmitting}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
};

export default AdminPage;