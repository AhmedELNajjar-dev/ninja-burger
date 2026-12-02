'use client';

import React from 'react';
import { Category } from '@/types';
import { cn } from '../ui/cn';
import { useTranslation } from '@/lib/useTranslation';

interface CategoryTabsProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CategoryTabs({ categories, activeId, onSelect }: CategoryTabsProps) {
  const { isArabic } = useTranslation();

  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-2 pb-3">
      <div className="flex items-center gap-2 sm:gap-3 w-max px-1">
        {categories.map((category) => {
          const isActive = category.id === activeId;
          const label = isArabic ? category.name_ar : (category.name_en || category.name_ar);
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              className={cn(
                'button-sm relative px-4 py-2 rounded-xl whitespace-nowrap border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow',
                isActive
                  ? 'border-ninja-red text-white bg-ninja-red'
                  : 'border-gray-200 dark:border-white/10 bg-white dark:bg-[#181818] text-gray-700 dark:text-white/75 hover:border-gray-300 dark:hover:border-white/25 hover:text-ninja-dark dark:hover:text-white'
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryTabs;
