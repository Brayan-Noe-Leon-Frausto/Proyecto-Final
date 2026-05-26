// src/services/productService.ts
import { supabase } from '@/lib/supabase'
import { Product, ProductFormData } from '@/types'

const mapProductToModel = (row: any): Product => ({
  id: row.id,
  name: row.name,
  description: row.description,
  price: row.price,
  categoryId: row.category_id,
  imageUrl: row.image_url,
  unit: row.unit,
  inStock: row.in_stock,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  category: row.categories ? {
    id: row.categories.id,
    name: row.categories.name,
    label: row.categories.label
  } : undefined
})

export const productService = {
  async getAll(search?: string, categoryId?: string): Promise<Product[]> {
    try {
      let query = supabase
        .from('products')
        .select(`
          *,
          categories (
            id,
            name,
            label
          )
        `)
        .order('created_at', { ascending: false })

      if (search) {
        query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`)
      }

      if (categoryId) {
        query = query.eq('category_id', categoryId)
      }

      const { data, error } = await query

      if (error) throw new Error(error.message)

      return data.map(mapProductToModel)
    } catch (error: any) {
      console.error('Error in productService.getAll:', error)
      throw new Error(error.message || 'Error fetching products')
    }
  },

  async getById(id: string): Promise<Product> {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          categories (
            id,
            name,
            label
          )
        `)
        .eq('id', id)
        .single()

      if (error) throw new Error(error.message)
      if (!data) throw new Error('Product not found')

      return mapProductToModel(data)
    } catch (error: any) {
      console.error('Error in productService.getById:', error)
      throw new Error(error.message || 'Error fetching product')
    }
  },

  async create(data: ProductFormData): Promise<Product> {
    try {
      const { data: result, error } = await supabase
        .from('products')
        .insert({
          name: data.name,
          description: data.description,
          price: data.price,
          category_id: data.categoryId,
          image_url: data.imageUrl,
          unit: data.unit,
          in_stock: data.inStock
        })
        .select(`
          *,
          categories (
            id,
            name,
            label
          )
        `)
        .single()

      if (error) throw new Error(error.message)

      return mapProductToModel(result)
    } catch (error: any) {
      console.error('Error in productService.create:', error)
      throw new Error(error.message || 'Error creating product')
    }
  },

  async update(id: string, data: Partial<ProductFormData>): Promise<Product> {
    try {
      const updateData: any = {}
      if (data.name !== undefined) updateData.name = data.name
      if (data.description !== undefined) updateData.description = data.description
      if (data.price !== undefined) updateData.price = data.price
      if (data.categoryId !== undefined) updateData.category_id = data.categoryId
      if (data.imageUrl !== undefined) updateData.image_url = data.imageUrl
      if (data.unit !== undefined) updateData.unit = data.unit
      if (data.inStock !== undefined) updateData.in_stock = data.inStock

      const { data: result, error } = await supabase
        .from('products')
        .update(updateData)
        .eq('id', id)
        .select(`
          *,
          categories (
            id,
            name,
            label
          )
        `)
        .single()

      if (error) throw new Error(error.message)

      return mapProductToModel(result)
    } catch (error: any) {
      console.error('Error in productService.update:', error)
      throw new Error(error.message || 'Error updating product')
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      if (error) throw new Error(error.message)
    } catch (error: any) {
      console.error('Error in productService.delete:', error)
      throw new Error(error.message || 'Error deleting product')
    }
  },

  async toggleStock(id: string, inStock: boolean): Promise<Product> {
    try {
      const { data: result, error } = await supabase
        .from('products')
        .update({ in_stock: inStock })
        .eq('id', id)
        .select(`
          *,
          categories (
            id,
            name,
            label
          )
        `)
        .single()

      if (error) throw new Error(error.message)

      return mapProductToModel(result)
    } catch (error: any) {
      console.error('Error in productService.toggleStock:', error)
      throw new Error(error.message || 'Error updating stock')
    }
  },

  async uploadImage(file: File): Promise<string> {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      return data.publicUrl
    } catch (error: any) {
      console.error('Error in productService.uploadImage:', error)
      throw new Error(error.message || 'Error uploading image')
    }
  }
}