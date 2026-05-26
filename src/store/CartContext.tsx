// src/store/CartContext.tsx
import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { CartState, CartAction, Product } from '@/types';
import { CART_STORAGE_KEY, CLIENT_STORAGE_KEY } from '@/constants';
import { getStorageData, setStorageData } from '@/utils/localStorage';

interface CartContextProps {
  state: CartState;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setClientName: (name: string) => void;
}

const initialState: CartState = {
  items: getStorageData(CART_STORAGE_KEY, []),
  clientName: getStorageData(CLIENT_STORAGE_KEY, ''),
};

export const CartContext = createContext<CartContextProps | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === action.product.id
      );
      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        const currentQty = updatedItems[existingItemIndex].quantity;
        if (currentQty < 99) {
          updatedItems[existingItemIndex].quantity = currentQty + 1;
        }
        return { ...state, items: updatedItems };
      }
      return { ...state, items: [...state.items, { product: action.product, quantity: 1 }] };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.product.id !== action.productId),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.product.id === action.productId
            ? { ...item, quantity: Math.max(1, Math.min(99, action.quantity)) }
            : item
        ),
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'SET_CLIENT_NAME':
      return { ...state, clientName: action.name };
    case 'LOAD_FROM_STORAGE':
      return action.state;
    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    setStorageData(CART_STORAGE_KEY, state.items);
  }, [state.items]);

  useEffect(() => {
    setStorageData(CLIENT_STORAGE_KEY, state.clientName);
  }, [state.clientName]);

  const addItem = (product: Product) => dispatch({ type: 'ADD_ITEM', product });
  const removeItem = (productId: string) => dispatch({ type: 'REMOVE_ITEM', productId });
  const updateQuantity = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const setClientName = (name: string) => dispatch({ type: 'SET_CLIENT_NAME', name });

  return (
    <CartContext.Provider
      value={{ state, addItem, removeItem, updateQuantity, clearCart, setClientName }}
    >
      {children}
    </CartContext.Provider>
  );
};