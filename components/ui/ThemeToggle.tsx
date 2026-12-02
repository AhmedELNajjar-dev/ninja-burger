'use client'

import React, { useEffect, useState } from 'react'
import { Moon, Sun } from '@phosphor-icons/react'
import { useThemeStore } from '@/store/themeStore'
import { useTranslation } from '@/lib/useTranslation'
import { cn } from './cn'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const { isArabic } = useTranslation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted ? theme === 'dark' : true
  const label = isDark
    ? isArabic
      ? 'الوضع الفاتح'
      : 'Light mode'
    : isArabic
      ? 'الوضع الداكن'
      : 'Dark mode'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={cn(
        'button-xsm flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border transition-all duration-200 cursor-pointer active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow',
        'bg-gray-100 hover:bg-gray-200 text-ninja-dark border-gray-200',
        'dark:bg-[#272727] dark:hover:bg-[#313131] dark:text-white dark:border-white/10',
        className
      )}
    >
      {isDark ? (
        <Sun size={16} weight="bold" className="text-ninja-yellow shrink-0" />
      ) : (
        <Moon size={16} weight="bold" className="text-ninja-red shrink-0" />
      )}
      {showLabel && <span>{label}</span>}
    </button>
  )
}
