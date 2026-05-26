// src/components/cart/CartSummary.tsx
import React, { useState } from 'react';
import { FileText, Trash } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';
import { generateOrderPDF } from '@/utils/generatePDF';
import { CLINIC_INFO } from '@/constants';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const CartSummary: React.FC = () => {
  const { items, clientName, setClientName, totalPrice, clearCart, totalItems } = useCart();
  const [error, setError] = useState('');

  const handleGeneratePDF = () => {
    if (items.length === 0) {
      setError('El carrito está vacío');
      return;
    }
    if (!clientName.trim()) {
      setError('Por favor ingresa tu nombre');
      return;
    }
    setError('');
    generateOrderPDF(items, clientName, CLINIC_INFO, totalPrice);
  };

  if (items.length === 0) return null;

  return (
    <div className="border-t border-gray-200 py-6 px-4 sm:px-6 bg-surface-light mt-auto">
      <div className="flex justify-between text-base font-medium text-dark mb-4">
        <p>Subtotal ({totalItems} {totalItems === 1 ? 'artículo' : 'artículos'})</p>
        <p className="text-xl font-bold text-primary">{formatCurrency(totalPrice)}</p>
      </div>
      
      <div className="mb-4">
        <Input
          label="Nombre del cliente para el pedido"
          placeholder="Ej. Juan Pérez"
          value={clientName}
          onChange={(e) => {
            setClientName(e.target.value);
            if (error) setError('');
          }}
          error={error}
        />
      </div>

      <div className="mt-6 space-y-3">
        <Button 
          fullWidth 
          onClick={handleGeneratePDF}
          className="flex items-center justify-center gap-2"
        >
          <FileText size={20} />
          Generar Pedido (PDF)
        </Button>
        <Button 
          fullWidth 
          variant="ghost" 
          onClick={clearCart}
          className="flex items-center justify-center gap-2 text-error hover:text-red-700 hover:bg-red-50"
        >
          <Trash size={18} />
          Vaciar carrito
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-gray-500">
        Al generar el pedido podrás descargarlo en formato PDF para presentarlo en la clínica.
      </p>
    </div>
  );
};