'use client'

import React from 'react'
import { useTranslation } from '@/lib/useTranslation'

export function MenuSectionHeader() {
  const { t, isArabic } = useTranslation()

  return (
    <div className="flex flex-col gap-2 mb-6 max-w-[680px]">
      <span className="caption-3 uppercase tracking-wider text-ninja-red bg-ninja-red/10 border border-ninja-red/20 px-3 py-1 rounded-full w-fit">
        {isArabic ? 'المنيو المباشر' : 'Live menu'}
      </span>
      <h2 className="heading-3 text-ninja-dark dark:text-white">{t.menuTitle}</h2>
      <p className="body-6 text-gray-600 dark:text-white/65">
        {isArabic
          ? 'اختر القسم، حدد الحجم، وأضف الإضافات التي تناسبك.'
          : 'Select a category, pick your patty size, and customize toppings.'}
      </p>
    </div>
  )
}
