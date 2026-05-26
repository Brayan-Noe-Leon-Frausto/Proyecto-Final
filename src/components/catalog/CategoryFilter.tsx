// src/components/catalog/CategoryFilter.tsx
import React from 'react';
import { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  isLoading?: boolean;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="flex space-x-2 animate-pulse py-2 overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-9 w-24 bg-gray-200 rounded-full flex-shrink-0"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex overflow-x-auto py-2 scrollbar-hide space-x-2 -mx-4 px-4 md:mx-0 md:px-0">
      <button
        onClick={() => onSelectCategory('')}
        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          selectedCategoryId === ''
            ? 'bg-primary text-white shadow-sm'
            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
        }`}
      >
        Todos
      </button>
      
      {categories.map((category) => {
        const isSelected = selectedCategoryId === category.id;
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              isSelected
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
};