// src/services/categoryService.ts
import { supabase } from '@/lib/supabase'
import { Category, ProductCategory } from '@/types'

export const categoryService = {
  async getAll(): Promise<Category[]> {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('label', { ascending: true })

      if (error) throw new Error(error.message)

      return data.map(row => ({
        id: row.id,
        name: row.name as ProductCategory,
        label: row.label
      }))
    } catch (error: any) {
      console.error('Error in categoryService.getAll:', error)
      throw new Error(error.message || 'Error fetching categories')
    }
  }
}