'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkle, Plus, Check, ShoppingBag } from '@phosphor-icons/react'
import type { Addon, AddonOption } from '@/types'
import { useTranslation } from '@/lib/useTranslation'
import { useCartStore } from '@/store/cartStore'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { DEFAULT_SAUCE_OPTIONS, DEFAULT_DRINK_OPTIONS, isSandwichTopping } from '@/lib/constants/menuData'

interface AddonsShowcaseProps {
  addons: Addon[]
  isLoggedIn?: boolean
}

const BASE_EASE = [0.22, 1, 0.36, 1] as const

const ADDON_EMOJIS: Record<string, string> = {
  'إضافة بيكون': '🥓',
  'Bacon Add-on': '🥓',
  'إضافة موتزاريلا': '🧀',
  'Mozzarella Add-on': '🧀',
  'إضافة مشروم': '🍄',
  'Mushroom Add-on': '🍄',
  'إضافة تركي': '🍗',
  'Turkey Add-on': '🍗',
  'إضافة بيبروني': '🍕',
  'Pepperoni Add-on': '🍕',
  'شريحة جبن': '🧀',
  'Cheese Slice': '🧀',
  'باكيت فرايز': '🍟',
  'Fries Packet': '🍟',
  'كاب صوص': '🥫',
  'Sauce Cup': '🥫',
  'مياه معدنية': '💧',
  'Mineral Water': '💧',
  'مياه غازية': '🥤',
  'Sparkling Water': '🥤',
  'Soft Drinks': '🥤',
  'كرمليز أوبيون': '🧅',
  'Caramelized Onion': '🧅',
  'إضافة هاليبنو': '🌶️',
  'Jalapeño Add-on': '🌶️',
}

export function AddonsShowcase({ addons, isLoggedIn }: AddonsShowcaseProps) {
  const router = useRouter()
  const { t, isArabic } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const addItem = useCartStore((state) => state.addItem)

  const standaloneAddons = addons.filter((addon) => !isSandwichTopping(addon))

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [activeAddonWithOptions, setActiveAddonWithOptions] = useState<Addon | null>(null)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [optionError, setOptionError] = useState<string | null>(null)
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  const getAddonOptions = (addon: Addon): AddonOption[] => {
    if (addon.options && addon.options.length > 0) {
      return addon.options
    }
    const lowerEn = (addon.name_en || '').toLowerCase()
    const nameAr = addon.name_ar || ''

    if (addon.id === 'addon-8' || lowerEn.includes('sauce') || nameAr.includes('صوص')) {
      return DEFAULT_SAUCE_OPTIONS
    }
    if (addon.id === 'addon-10' || lowerEn.includes('drink') || lowerEn.includes('sparkling') || nameAr.includes('غازية')) {
      return DEFAULT_DRINK_OPTIONS
    }
    return []
  }

  const handleDirectAdd = (addon: Addon) => {
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }

    addItem({
      menuItemId: addon.id,
      name_ar: addon.name_ar,
      name_en: addon.name_en,
      size: 'single',
      unitPrice: addon.price,
      addons: [],
    })

    setJustAddedId(addon.id)
    setTimeout(() => setJustAddedId(null), 1500)
  }

  const handleOpenOptionModal = (addon: Addon) => {
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }

    const opts = getAddonOptions(addon)
    const firstAvailable = opts.find((o) => o.is_available !== false)
    setSelectedOptionId(firstAvailable ? firstAvailable.id : null)
    setOptionError(null)
    setActiveAddonWithOptions(addon)
  }

  const handleConfirmOptionAdd = () => {
    if (!activeAddonWithOptions) return
    if (!isLoggedIn) {
      setShowAuthModal(true)
      return
    }

    const opts = getAddonOptions(activeAddonWithOptions)
    const chosenOpt = opts.find((o) => o.id === selectedOptionId)

    if (!chosenOpt || chosenOpt.is_available === false) {
      setOptionError(
        isArabic
          ? 'يرجى اختيار نكهة متوفرة قبل الإضافة للسلة.'
          : 'Please select an available flavor before adding to cart.'
      )
      return
    }

    const fullNameAr = `${activeAddonWithOptions.name_ar} (${chosenOpt.name_ar})`
    const fullNameEn = `${activeAddonWithOptions.name_en} (${chosenOpt.name_en})`

    addItem({
      menuItemId: activeAddonWithOptions.id,
      name_ar: fullNameAr,
      name_en: fullNameEn,
      size: 'single',
      unitPrice: activeAddonWithOptions.price,
      addons: [],
    })

    const addedAddonId = activeAddonWithOptions.id
    setActiveAddonWithOptions(null)
    setSelectedOptionId(null)
    setOptionError(null)

    setJustAddedId(addedAddonId)
    setTimeout(() => setJustAddedId(null), 1500)
  }

  return (
    <div className="space-y-6">
      {/* Informative Banner */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: BASE_EASE }}
        className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 shadow-card dark:shadow-none rounded-2xl p-4 sm:p-6 flex items-start gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#272727] border border-gray-200 dark:border-white/10 flex items-center justify-center shrink-0 text-ninja-red dark:text-ninja-yellow">
          <Sparkle size={20} weight="fill" />
        </div>
        <div>
          <h3 className="title-2 text-ninja-dark dark:text-white">{t.addonsShowcaseTitle}</h3>
          <p className="body-6 text-gray-600 dark:text-white/65 mt-1">{t.addonsShowcaseSubtitle}</p>
        </div>
      </motion.div>

      {/* Grid of Standalone Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {standaloneAddons.map((addon) => {
          const emoji =
            ADDON_EMOJIS[addon.name_ar] ||
            ADDON_EMOJIS[addon.name_en] ||
            '✨'
          const name = isArabic ? addon.name_ar : (addon.name_en || addon.name_ar)
          const secondaryName = isArabic ? addon.name_en : addon.name_ar
          const isAvailable = addon.is_available !== false

          const optionsList = getAddonOptions(addon)
          const hasOptions = optionsList.length > 0
          const isAdded = justAddedId === addon.id

          return (
            <article
              key={addon.id}
              className={`bg-white dark:bg-[#181818] rounded-2xl p-4 border shadow-card dark:shadow-none flex flex-col justify-between transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isAvailable
                  ? 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/25'
                  : 'border-gray-200 dark:border-white/10 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-4xl select-none" role="img" aria-label={name}>
                    {emoji}
                  </span>
                  {!isAvailable ? (
                    <span className="caption-4 text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/30 px-2 py-0.5 rounded-full">
                      {isArabic ? 'غير متوفر' : 'Out of stock'}
                    </span>
                  ) : hasOptions ? (
                    <span className="caption-4 text-amber-700 dark:text-ninja-yellow bg-amber-50 dark:bg-ninja-yellow/10 border border-amber-200 dark:border-ninja-yellow/30 px-2 py-0.5 rounded-full">
                      {isArabic ? 'متعدد النكهات' : 'Multiple Flavors'}
                    </span>
                  ) : (
                    <span className="caption-4 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-2 py-0.5 rounded-full">
                      {isArabic ? 'طلب مباشر' : 'Direct Order'}
                    </span>
                  )}
                </div>

                <h4 className="title-3 text-ninja-dark dark:text-white">{name}</h4>
                {secondaryName && (
                  <span className="caption-5 text-gray-400 dark:text-white/45 block mt-0.5">
                    {secondaryName}
                  </span>
                )}

                {hasOptions && isAvailable && (
                  <p className="caption-4 text-amber-700 dark:text-ninja-yellow/90 mt-2">
                    {isArabic
                      ? `متاح بـ ${optionsList.filter((o) => o.is_available !== false).length} نكهات`
                      : `Available in ${optionsList.filter((o) => o.is_available !== false).length} flavors`}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-200 dark:border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="caption-4 text-gray-500 dark:text-white/50">{t.priceLabel}</span>
                  <span className="title-2 text-ninja-dark dark:text-white">
                    {addon.price}{' '}
                    <span className="caption-3 text-ninja-red dark:text-ninja-yellow">{t.currency}</span>
                  </span>
                </div>

                {!isAvailable ? (
                  <button
                    disabled
                    className="button-sm w-full py-2 px-3 rounded-xl bg-gray-100 dark:bg-[#272727] text-gray-400 dark:text-white/40 cursor-not-allowed"
                  >
                    {isArabic ? 'غير متوفر حالياً' : 'Currently Unavailable'}
                  </button>
                ) : hasOptions ? (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleOpenOptionModal(addon)}
                    className="w-full"
                  >
                    <Plus size={14} weight="bold" />
                    <span>{isArabic ? 'اختر النكهة' : 'Choose Flavor'}</span>
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant={isAdded ? 'secondary' : 'primary'}
                    onClick={() => handleDirectAdd(addon)}
                    className="w-full"
                  >
                    {isAdded ? (
                      <>
                        <Check size={14} weight="bold" />
                        <span>{t.addedToCart}</span>
                      </>
                    ) : (
                      <>
                        <Plus size={14} weight="bold" />
                        <span>{t.addToCart}</span>
                      </>
                    )}
                  </Button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {/* Flavor / Variant Selection Modal */}
      {activeAddonWithOptions && (
        <Modal
          isOpen={true}
          onClose={() => {
            setActiveAddonWithOptions(null)
            setSelectedOptionId(null)
            setOptionError(null)
          }}
          title={
            isArabic
              ? `${activeAddonWithOptions.name_ar} · اختر النوع المفضل`
              : `${activeAddonWithOptions.name_en} · Choose Your Flavor`
          }
        >
          <div className="space-y-4 py-2">
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl select-none">
                  {ADDON_EMOJIS[activeAddonWithOptions.name_ar] || '🥫'}
                </span>
                <div>
                  <h4 className="title-4 text-ninja-dark">
                    {isArabic ? activeAddonWithOptions.name_ar : activeAddonWithOptions.name_en}
                  </h4>
                  <p className="caption-5 text-gray-500">{t.selectFlavorNotice}</p>
                </div>
              </div>
              <span className="title-3 text-ninja-red shrink-0">
                {activeAddonWithOptions.price} {t.currency}
              </span>
            </div>

            {optionError && (
              <div
                role="alert"
                className="caption-4 bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg"
              >
                {optionError}
              </div>
            )}

            <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-ninja pe-1">
              {getAddonOptions(activeAddonWithOptions).map((option) => {
                const isAvail = option.is_available !== false
                const isSelected = selectedOptionId === option.id
                const optName = isArabic ? option.name_ar : option.name_en
                const optSecondary = isArabic ? option.name_en : option.name_ar

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={!isAvail}
                    onClick={() => {
                      if (isAvail) {
                        setSelectedOptionId(option.id)
                        setOptionError(null)
                      }
                    }}
                    className={`w-full p-3 rounded-xl border text-start flex items-center justify-between transition-colors duration-300 ${
                      !isAvail
                        ? 'opacity-40 bg-gray-100 border-gray-200 cursor-not-allowed select-none'
                        : isSelected
                          ? 'border-ninja-red bg-red-50/50 cursor-pointer'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          !isAvail
                            ? 'border-gray-300 bg-gray-200'
                            : isSelected
                              ? 'border-ninja-red bg-ninja-red text-white'
                              : 'border-gray-300 bg-white'
                        }`}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>

                      <div>
                        <div className="body-4 text-ninja-dark">{optName}</div>
                        {optSecondary && (
                          <div className="caption-5 text-gray-500">{optSecondary}</div>
                        )}
                      </div>
                    </div>

                    {!isAvail && (
                      <span className="caption-4 text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                        {isArabic ? 'غير متوفر' : 'Unavailable'}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => {
                  setActiveAddonWithOptions(null)
                  setSelectedOptionId(null)
                  setOptionError(null)
                }}
              >
                {t.close}
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={!selectedOptionId}
                onClick={handleConfirmOptionAdd}
              >
                <ShoppingBag size={15} weight="bold" />
                <span>{t.addToCartWithOption}</span>
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Auth Required Modal */}
      {showAuthModal && (
        <Modal
          isOpen={true}
          onClose={() => setShowAuthModal(false)}
          title={isArabic ? 'تسجيل الدخول مطلوب' : 'Sign in required'}
        >
          <div className="text-center py-4 space-y-4">
            <p className="body-6 text-gray-600">
              {isArabic
                ? 'يرجى تسجيل الدخول أو إنشاء حساب جديد لتتمكن من إضافة الأصناف إلى السلة ومتابعة الطلب.'
                : 'Please sign in or create an account to add items to your cart and place orders.'}
            </p>
            <div className="flex gap-3 justify-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-700 hover:bg-gray-100"
                onClick={() => setShowAuthModal(false)}
              >
                {isArabic ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => router.push('/login')}
              >
                {t.login}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
