'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MenuItem, Addon } from '@/types';
import { MenuCard } from './MenuCard';
import { useTranslation } from '@/lib/useTranslation';

interface MenuGridProps {
  items: MenuItem[];
  addons: Addon[];
  isLoggedIn?: boolean;
}

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function MenuGrid({ items, addons, isLoggedIn }: MenuGridProps) {
  const { t, isArabic } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 rounded-2xl py-16 px-4 text-center flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-[#272727] border border-gray-200 dark:border-white/10 flex items-center justify-center text-2xl">
          🥷
        </div>
        <h3 className="title-2 text-ninja-dark dark:text-white">{t.noItemsHere}</h3>
        <p className="body-6 text-gray-500 dark:text-white/60 max-w-sm">
          {isArabic
            ? 'اختر قسماً آخر من الأعلى لتصفح الأصناف المتاحة حالياً.'
            : t.moreItemsSoon}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((menuItem, idx) => (
        <motion.div
          key={menuItem.id}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
            ease: BASE_EASE,
          }}
        >
          <MenuCard item={menuItem} addons={addons} isLoggedIn={isLoggedIn} />
        </motion.div>
      ))}
    </div>
  );
}
