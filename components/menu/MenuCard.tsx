'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, CaretDown, CaretUp, Plus, Sparkle, Lock } from '@phosphor-icons/react';
import { MenuItem, Addon, ItemSize, SIZE_LABELS } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { cn } from '../ui/cn';
import { Button } from '../ui/Button';
import { useTranslation } from '@/lib/useTranslation';
import { getLocalizedDescription } from '@/lib/menuTranslations';
import { isSandwichTopping } from '@/lib/constants/menuData';

interface MenuCardProps {
  item: MenuItem;
  addons: Addon[];
  isLoggedIn?: boolean;
}

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function MenuCard({ item, addons, isLoggedIn }: MenuCardProps) {
  const router = useRouter();
  const { t, isArabic } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const addItem = useCartStore((state) => state.addItem);
  const [selectedSize, setSelectedSize] = useState<ItemSize>('single');
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [showAddons, setShowAddons] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const sizes: { size: ItemSize; price: number }[] = [
    { size: 'single' as ItemSize, price: item.price_single },
    { size: 'double' as ItemSize, price: item.price_double ?? null },
    { size: 'triple' as ItemSize, price: item.price_triple ?? null },
  ].filter((s): s is { size: ItemSize; price: number } => s.price !== null && s.price > 0);

  const effectiveSize = sizes.some((s) => s.size === selectedSize)
    ? selectedSize
    : (sizes[0]?.size ?? 'single');

  const toppings = addons.filter(isSandwichTopping);

  const currentPrice = sizes.find((s) => s.size === effectiveSize)?.price || item.price_single;
  const addonsTotal = toppings
    .filter((a) => selectedAddons.has(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const totalPrice = currentPrice + addonsTotal;

  const toggleAddon = (id: string) => {
    const newSet = new Set(selectedAddons);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedAddons(newSet);
  };

  const handleAdd = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    const chosenAddons = toppings
      .filter((a) => selectedAddons.has(a.id))
      .map((a) => ({ id: a.id, name_ar: a.name_ar, price: a.price }));

    addItem({
      menuItemId: item.id,
      name_ar: item.name_ar,
      name_en: item.name_en,
      size: effectiveSize,
      unitPrice: currentPrice,
      addons: chosenAddons,
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const localizedDesc = getLocalizedDescription(
    item.name_en,
    item.name_ar,
    item.description_ar,
    isArabic,
    item.description_en
  );

  return (
    <article
      className={cn(
        'bg-white dark:bg-[#181818] rounded-2xl border border-gray-200 dark:border-white/10 shadow-card dark:shadow-none p-2 flex flex-col h-full transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        !item.is_available
          ? 'opacity-60 select-none'
          : 'hover:border-gray-300 dark:hover:border-white/25'
      )}
    >
      {/* Image Container (B3 nested radius: 16px outer - 8px padding = 8px inner rounded-lg) */}
      <div className="h-48 bg-gray-100 dark:bg-[#1F1F1F] rounded-lg relative flex items-center justify-center overflow-hidden">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={isArabic ? item.name_ar : (item.name_en || item.name_ar)}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="text-center p-4">
            <span className="text-6xl select-none" role="img" aria-label="Burger">
              🍔
            </span>
            <div className="mt-2 caption-4 text-gray-500 dark:text-white/50 uppercase tracking-wider">
              Ninja Recipe
            </div>
          </div>
        )}

        <div className="caption-3 absolute top-3 end-3 bg-white/95 dark:bg-[#181818]/90 text-ninja-red dark:text-ninja-yellow border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none px-3 py-1 rounded-full">
          {t.freshDaily}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="heading-6 text-ninja-dark dark:text-white">
              {isArabic ? item.name_ar : (item.name_en || item.name_ar)}
            </h3>
            <span className="caption-4 text-gray-400 dark:text-white/45 shrink-0 pt-1">
              {isArabic ? item.name_en : item.name_ar}
            </span>
          </div>

          {localizedDesc && (
            <p className="body-6 text-gray-600 dark:text-white/65 mt-2 line-clamp-2">{localizedDesc}</p>
          )}
        </div>

        {/* Sizes Selector */}
        {sizes.length > 1 && (
          <div className="space-y-2">
            <span className="caption-4 text-gray-500 dark:text-white/50 block">{t.sizeLabel}</span>
            <div className="grid grid-cols-3 gap-1.5 bg-gray-100 dark:bg-[#1F1F1F] p-1 rounded-xl border border-gray-200 dark:border-white/10">
              {sizes.map(({ size, price }) => {
                const isSelected = effectiveSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'py-1.5 px-2 rounded-lg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col items-center justify-center gap-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow',
                      isSelected
                        ? 'bg-ninja-red text-white'
                        : 'text-gray-600 dark:text-white/65 hover:text-ninja-dark dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/5'
                    )}
                  >
                    <span className="caption-3">
                      {isArabic
                        ? SIZE_LABELS[size]
                        : size === 'single'
                          ? 'Single'
                          : size === 'double'
                            ? 'Double'
                            : 'Triple'}
                    </span>
                    <span className={cn('caption-5', isSelected ? 'text-white/90' : 'text-gray-500 dark:text-white/45')}>
                      {price} {t.currency}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Collapsible Add-ons section */}
        {toppings.length > 0 && (
          <div className="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden bg-gray-50 dark:bg-[#1F1F1F]">
            <button
              type="button"
              onClick={() => setShowAddons((prev) => !prev)}
              aria-expanded={showAddons}
              className="w-full px-3 py-2 flex items-center justify-between caption-3 text-ninja-dark dark:text-white/85 hover:text-ninja-red dark:hover:text-white transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
            >
              <div className="flex items-center gap-2">
                <Sparkle size={14} weight="fill" className="text-ninja-yellow" />
                <span>{t.customizeAddons}</span>
                {selectedAddons.size > 0 && (
                  <span className="bg-ninja-yellow text-[#000000] caption-3 px-2 py-0.5 rounded-full">
                    {selectedAddons.size}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-gray-500 dark:text-white/50">
                <span className="caption-5">
                  {showAddons ? t.close : `(${toppings.length})`}
                </span>
                {showAddons ? <CaretUp size={14} weight="bold" /> : <CaretDown size={14} weight="bold" />}
              </div>
            </button>

            {showAddons && (
              <div className="px-3 pb-3 pt-2 border-t border-gray-200 dark:border-white/10 max-h-48 overflow-y-auto scrollbar-ninja space-y-1.5">
                {toppings.map((addon) => {
                  const isChecked = selectedAddons.has(addon.id);
                  const isAvailable = addon.is_available !== false;
                  return (
                    <label
                      key={addon.id}
                      onClick={() => {
                        if (isAvailable && item.is_available) {
                          toggleAddon(addon.id);
                        }
                      }}
                      className={cn(
                        'flex items-center justify-between p-2 rounded-lg caption-4 transition-colors duration-300',
                        !isAvailable
                          ? 'opacity-45 cursor-not-allowed'
                          : 'cursor-pointer',
                        isChecked
                          ? 'bg-ninja-red/10 dark:bg-ninja-red/20 text-ninja-dark dark:text-white border border-ninja-red/30 dark:border-ninja-red/40'
                          : isAvailable
                            ? 'hover:bg-gray-100 dark:hover:bg-white/5 text-gray-700 dark:text-white/80'
                            : 'text-gray-400 dark:text-white/40'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center transition-colors',
                            !isAvailable
                              ? 'border-gray-300 dark:border-white/20 bg-gray-100 dark:bg-white/5'
                              : isChecked
                                ? 'bg-ninja-red border-ninja-red text-white'
                                : 'border-gray-300 dark:border-white/30'
                          )}
                        >
                          {isChecked && <Check size={12} weight="bold" />}
                        </div>
                        <span>{isArabic ? addon.name_ar : (addon.name_en || addon.name_ar)}</span>
                      </div>
                      <span className="text-gray-500 dark:text-white/60">+{addon.price} {t.currency}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Bottom Price + Add to Cart */}
        <div className="pt-3 border-t border-gray-200 dark:border-white/10 flex items-center justify-between gap-3">
          <div>
            <span className="caption-5 text-gray-500 dark:text-white/50 block">{t.priceLabel}</span>
            <span className="heading-5 text-ninja-dark dark:text-white">
              {totalPrice}{' '}
              <span className="caption-1 text-ninja-red dark:text-ninja-yellow">{t.currency}</span>
            </span>
          </div>

          <Button
            onClick={handleAdd}
            variant={isAdded ? 'secondary' : 'primary'}
            size="md"
            className="min-w-[128px]"
            disabled={!item.is_available}
          >
            {isAdded ? (
              <span className="flex items-center gap-1.5">
                <Check size={16} weight="bold" />
                <span>{t.addedToCart}</span>
              </span>
            ) : item.is_available ? (
              <span className="flex items-center gap-1.5">
                <Plus size={16} weight="bold" />
                <span>{t.addToCart}</span>
              </span>
            ) : (
              t.outOfStock
            )}
          </Button>
        </div>
      </div>

      {/* Login Required Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: BASE_EASE }}
              className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/15 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-xl"
            >
              <div className="w-12 h-12 bg-gray-100 dark:bg-[#272727] border border-gray-200 dark:border-white/10 text-ninja-red dark:text-ninja-yellow rounded-xl flex items-center justify-center mx-auto">
                <Lock size={24} weight="bold" />
              </div>
              <h3 className="heading-6 text-ninja-dark dark:text-white">
                {isArabic ? 'تسجيل الدخول مطلوب' : 'Sign in required'}
              </h3>
              <p className="body-6 text-gray-600 dark:text-white/65">
                {isArabic
                  ? `لإضافة ${item.name_ar} إلى سلتك وحفظ طلباتك في حسابك، يرجى تسجيل الدخول أولاً.`
                  : `Sign in to add ${item.name_en || item.name_ar} to your cart and save your orders.`}
              </p>
              <div className="space-y-2 pt-2">
                <Button
                  type="button"
                  onClick={() => router.push('/login?redirect=/')}
                  className="w-full"
                >
                  {t.login}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push('/register')}
                  className="w-full"
                >
                  {t.register}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAuthModal(false)}
                  className="w-full"
                >
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </article>
  );
}
