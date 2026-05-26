// src/hooks/useCart.ts
import { useContext } from 'react';
import { CartContext } from '@/store/CartContext';

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  const { state, ...actions } = context;
  
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = state.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return {
    ...state,
    ...actions,
    totalItems,
    totalPrice
  };
};