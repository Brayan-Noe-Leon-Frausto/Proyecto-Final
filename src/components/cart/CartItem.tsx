// src/components/cart/CartItem.tsx
import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/formatCurrency';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex py-4 border-b border-gray-100 last:border-0">
      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x300/e7f3e8/2d6a4f?text=${encodeURIComponent(product.name)}`;
          }}
        />
      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-dark">
            <h4 className="line-clamp-2 pr-4">{product.name}</h4>
            <p className="ml-4 whitespace-nowrap font-bold text-primary">
              {formatCurrency(product.price * quantity)}
            </p>
          </div>
          <p className="mt-1 text-sm text-gray-500">{formatCurrency(product.price)} {product.unit}</p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="p-1 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-l-md disabled:opacity-50"
              disabled={quantity <= 1}
              aria-label="Disminuir cantidad"
            >
              <Minus size={16} />
            </button>
            <span className="px-3 font-medium text-dark">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="p-1 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-r-md disabled:opacity-50"
              disabled={quantity >= 99}
              aria-label="Aumentar cantidad"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="font-medium text-error hover:text-red-700 flex items-center gap-1"
          >
            <Trash2 size={16} />
            <span className="sr-only sm:not-sr-only text-xs">Eliminar</span>
          </button>
        </div>
      </div>
    </div>
  );
};