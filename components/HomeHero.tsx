'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Clock, Flame, MapPin } from '@phosphor-icons/react'
import { useTranslation } from '@/lib/useTranslation'

const BASE_EASE = [0.22, 1, 0.36, 1] as const

export default function HomeHero() {
  const { t, isArabic } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      aria-label={isArabic ? 'القسم الرئيسي' : 'Hero'}
      className="relative bg-surface-0 pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Ninja Red ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(204,31,26,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(204,31,26,0.24),transparent_55%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Copy & Single Primary CTA (A2 + B5) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start gap-6"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: BASE_EASE }}
          >
            {/* Proof / Context Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ninja-red/10 dark:bg-ninja-red/20 border border-ninja-red/25 dark:border-ninja-red/35 text-ninja-red dark:text-ninja-yellow shadow-sm dark:shadow-none caption-4 font-semibold">
              <Flame size={16} weight="fill" className="text-ninja-red dark:text-ninja-yellow shrink-0" />
              <span>
                {isArabic
                  ? 'شارع 9، المعادي · تجهيز خلال 15 إلى 25 دقيقة'
                  : 'Street 9, Maadi · Fresh off the grill in 15 to 25 mins'}
              </span>
            </div>

            {/* Hero Heading: max-w-[680px], meaningful line breaks with Ninja Red highlight */}
            <h1 className="heading-1 max-w-[680px] pb-2 text-ninja-dark dark:text-white">
              {isArabic ? (
                <>
                  سماش برجر طازج
                  <br />
                  <span className="text-ninja-red">يوصلك سخن في المعادي</span>
                </>
              ) : (
                <>
                  Fresh charcoal smash burgers
                  <br />
                  <span className="text-ninja-red">delivered hot in Maadi</span>
                </>
              )}
            </h1>

            {/* Subheadline: max-w-[680px], no hyphens */}
            <p className="body-3 max-w-[680px] text-gray-600 dark:text-white/75 text-base sm:text-lg">
              {isArabic
                ? 'سندوتشات بيف سماش وتشيكن مقرمشة تتحضر عند الطلب بمكونات طازجة يومياً، مع تتبع مباشر وتثبيت موقعك بدقة.'
                : 'Hand pressed beef smash and crispy chicken crafted to order with daily fresh ingredients, live order updates, and pin accurate Maadi delivery.'}
            </p>

            {/* Single Primary CTA + Proof Signal */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="button-md inline-flex items-center gap-2 bg-ninja-red hover:bg-ninja-red-dark active:scale-[0.98] text-white px-4 py-3 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-surface-0"
              >
                <span>{t.orderNow}</span>
                <ArrowDown size={18} weight="bold" />
              </a>

              <div className="flex items-center gap-2 caption-2 text-gray-500 dark:text-white/60">
                <MapPin size={16} weight="bold" className="text-ninja-red dark:text-ninja-yellow shrink-0" />
                <span>
                  {isArabic
                    ? '156 شارع 9، ميدان دمشق'
                    : '156 Street 9, Damascus Sq'}
                </span>
              </div>
            </div>

            {/* Proof bar (no invented stats; placeholder for verified rating) */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-gray-200 dark:border-white/10 w-full max-w-[680px]">
              <div className="flex items-center gap-2 caption-2 text-gray-600 dark:text-white/70">
                <Clock size={16} weight="bold" className="text-ninja-red dark:text-ninja-yellow shrink-0" />
                <span>
                  {isArabic
                    ? 'يومياً 12:00 ظهراً حتى 2:00 صباحاً'
                    : 'Daily 12:00 PM to 2:00 AM'}
                </span>
              </div>
              <div className="caption-2 text-gray-600 dark:text-white/70">
                {isArabic
                  ? 'تقييم العملاء: {{customerRating}}'
                  : 'Customer rating: {{customerRating}}'}
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Card (B3 nested radius: outer rounded-2xl (16px) - p-2 (8px) = inner rounded-lg (8px)) */}
          <motion.div
            className="lg:col-span-5"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: BASE_EASE }}
          >
            <div className="bg-white dark:bg-[#181818] border-2 border-ninja-red/25 dark:border-ninja-red/35 shadow-ninja dark:shadow-ninja rounded-2xl p-2">
              <div className="bg-gradient-to-b from-red-50/70 to-gray-50 dark:from-ninja-red/10 dark:to-[#1F1F1F] rounded-lg p-6 sm:p-8 flex flex-col items-center text-center gap-6">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-ninja-red/10 dark:bg-ninja-red/20 border border-ninja-red/25 dark:border-ninja-red/35 shadow-sm flex items-center justify-center select-none">
                  <span className="text-6xl sm:text-7xl" role="img" aria-label="Ninja Burger">
                    🍔
                  </span>
                </div>

                <div className="space-y-2 max-w-xs">
                  <div className="caption-3 uppercase tracking-wider text-ninja-red dark:text-ninja-yellow">
                    {t.freshDaily}
                  </div>
                  <h2 className="heading-5 text-ninja-dark dark:text-white">
                    {isArabic ? 'نينجا سماش الأصلي' : 'Signature Ninja Smash'}
                  </h2>
                  <p className="body-6 text-gray-600 dark:text-white/65">
                    {isArabic
                      ? 'لحم بقري صافي مشوي على الصاج مع جبن شيدر ذائب وصوص نينجا الخاص.'
                      : 'Pure smashed beef seared on flat iron with melted cheddar and house Ninja sauce.'}
                  </p>
                </div>

                <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-gray-200 dark:border-white/10">
                  <div className="bg-white dark:bg-[#181818] border border-gray-100 dark:border-transparent rounded-lg p-3 text-center">
                    <div className="caption-5 text-gray-500 dark:text-white/50">
                      {isArabic ? 'الاستلام من الفرع' : 'Branch pickup'}
                    </div>
                    <div className="title-4 text-ninja-dark dark:text-white mt-1">
                      {isArabic ? 'مجاناً' : 'Free'}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-[#181818] border border-gray-100 dark:border-transparent rounded-lg p-3 text-center">
                    <div className="caption-5 text-gray-500 dark:text-white/50">
                      {isArabic ? 'الدفع' : 'Payment'}
                    </div>
                    <div className="title-4 text-ninja-dark dark:text-white mt-1">
                      {isArabic ? 'عند الاستلام' : 'Cash on delivery'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
