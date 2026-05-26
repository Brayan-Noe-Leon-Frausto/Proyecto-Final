// src/types/index.ts
export type ProductCategory = 'alimento' | 'medicamento' | 'accesorio' | 'higiene' | 'suplemento' | 'otro'

export interface Category {
  id: string
  name: ProductCategory
  label: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  categoryId: string | null
  category?: Category
  imageUrl: string
  unit: string
  inStock: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductFormData {
  name: string
  description: string
  price: number
  categoryId: string
  imageUrl: string
  unit: string
  inStock: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  clientName: string
}

export type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'SET_CLIENT_NAME'; name: string }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_FROM_STORAGE'; state: CartState }

export type CrudMode = 'list' | 'create' | 'edit' | 'delete'

export interface ClinicInfo {
  name: string;
  address: string;
  phones: string[];
  schedule: string;
  email: string;
  mapEmbedUrl: string;
}
