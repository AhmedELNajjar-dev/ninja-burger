'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Hamburger, MapPin, Moped } from '@phosphor-icons/react'
import { useTranslation } from '@/lib/useTranslation'

const BASE_EASE = [0.22, 1, 0.36, 1] as const

export function HowItWorksSection() {
  const { isArabic } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  const steps = isArabic
    ? [
        {
          number: '01',
          icon: Hamburger,
          title: 'اختر الساندوتش والإضافات',
          desc: 'حدد الحجم المناسب من سنجل أو دابل أو تريبل وأضف الصوصات والجبن حسب ذوقك.',
        },
        {
          number: '02',
          icon: MapPin,
          title: 'ثبّت موقعك على الخريطة',
          desc: 'حدد عنوانك في المعادي بدبوس الخريطة المباشر أو اختر الاستلام السريع من الفرع مجاناً.',
        },
        {
          number: '03',
          icon: Moped,
          title: 'تجهيز فوري وتوصيل سخن',
          desc: 'نبدأ التحضير فور تأكيد طلبك وتتابع حالة الأوردر لحظة بلحظة حتى باب البيت.',
        },
      ]
    : [
        {
          number: '01',
          icon: Hamburger,
          title: 'Pick your smash and toppings',
          desc: 'Choose single, double, or triple patties and customize melted cheese and house sauces.',
        },
        {
          number: '02',
          icon: MapPin,
          title: 'Pin your exact Maadi location',
          desc: 'Drop a pin on the live map for accurate delivery or pick up free from Street 9.',
        },
        {
          number: '03',
          icon: Moped,
          title: 'Seared fresh and delivered hot',
          desc: 'Your order hits the grill right away with live status updates until it reaches your door.',
        },
      ]

  return (
    <section
      aria-label={isArabic ? 'كيف تطلب' : 'How it works'}
      className="bg-surface-0 py-16 sm:py-20 border-t border-gray-200 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Problem to solution header */}
        <motion.div
          className="max-w-[680px] space-y-3"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: BASE_EASE }}
        >
          <span className="caption-3 uppercase tracking-wider text-ninja-red bg-ninja-red/10 border border-ninja-red/20 px-3 py-1 rounded-full inline-block">
            {isArabic ? 'ليه نينجا برجر' : 'Why Ninja Burger'}
          </span>
          <h2 className="heading-3 text-ninja-dark dark:text-white">
            {isArabic
              ? 'بدون انتظار طويل أو عناوين ضائعة في المعادي'
              : 'No cold patties or lost delivery drivers in Maadi'}
          </h2>
          <p className="body-3 text-gray-600 dark:text-white/70">
            {isArabic
              ? 'تطلب مباشرة من المطبخ في ثلاث خطوات واضحة مع أسعار شفافة وتأكيد فوري.'
              : 'Order straight from the kitchen in three clear steps with transparent pricing and instant confirmation.'}
          </p>
        </motion.div>

        {/* 3 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.article
                key={step.number}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: BASE_EASE,
                }}
                className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 hover:border-ninja-red/40 dark:hover:border-ninja-red/40 shadow-card dark:shadow-none rounded-2xl p-2 flex flex-col transition-colors duration-300"
              >
                <div className="bg-gray-50 dark:bg-[#1F1F1F] rounded-lg p-6 flex-1 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-ninja-red/10 dark:bg-ninja-red/20 border border-ninja-red/20 dark:border-ninja-red/30 flex items-center justify-center text-ninja-red dark:text-ninja-yellow">
                      <Icon size={20} weight="bold" />
                    </div>
                    <span className="caption-3 text-ninja-red dark:text-ninja-yellow bg-ninja-red/10 dark:bg-ninja-red/15 px-2.5 py-0.5 rounded-full font-mono">{step.number}</span>
                  </div>
                  <h3 className="title-2 text-ninja-dark dark:text-white">{step.title}</h3>
                  <p className="body-6 text-gray-600 dark:text-white/65">{step.desc}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
