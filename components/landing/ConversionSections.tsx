'use client'

import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUp,
  CaretDown,
  CheckCircle,
  Quotes,
  ShieldCheck,
  Wallet,
} from '@phosphor-icons/react'
import { useTranslation } from '@/lib/useTranslation'
import { cn } from '../ui/cn'

const BASE_EASE = [0.22, 1, 0.36, 1] as const

export function ConversionSections() {
  const { t, isArabic } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const guarantees = isArabic
    ? [
        {
          icon: Wallet,
          title: 'الدفع عند الاستلام',
          desc: 'لا حاجة لبطاقة بنكية. ادفع كاش عند استلام طلبك مباشرة.',
        },
        {
          icon: ShieldCheck,
          title: 'إلغاء مجاني قبل التجهيز',
          desc: 'يمكنك إلغاء طلبك من صفحة طلباتي طالما لم يبدأ المطبخ في التحضير.',
        },
        {
          icon: CheckCircle,
          title: 'استلام مجاني من الفرع',
          desc: 'اطلب مسبقاً واستلم من شارع 9 بدون أي رسوم توصيل.',
        },
      ]
    : [
        {
          icon: Wallet,
          title: 'Pay cash on delivery',
          desc: 'No card required online. Pay in cash only when your order arrives.',
        },
        {
          icon: ShieldCheck,
          title: 'Cancel before kitchen prep',
          desc: 'Cancel directly from My Orders while your order is still pending.',
        },
        {
          icon: CheckCircle,
          title: 'Free Street 9 pickup',
          desc: 'Order ahead and pick up from our Maadi branch with zero delivery fee.',
        },
      ]

  const testimonials = [
    {
      quote: '{{testimonial_1}}',
      author: '{{customerName_1}}',
      area: isArabic ? 'المعادي، القاهرة' : 'Maadi, Cairo',
    },
    {
      quote: '{{testimonial_2}}',
      author: '{{customerName_2}}',
      area: isArabic ? 'دجلة، المعادي' : 'Degla, Maadi',
    },
  ]

  const faqs = isArabic
    ? [
        {
          q: 'كم يستغرق التوصيل داخل المعادي؟',
          a: 'يتم تحضير الطلب طازجاً خلال 15 إلى 25 دقيقة، ويصل عبر المندوب حسب موقعك داخل نطاق المعادي.',
        },
        {
          q: 'ما هي رسوم التوصيل وهل يوجد استلام من الفرع؟',
          a: 'رسوم التوصيل ثابتة 35 جنيه داخل المعادي. كما يمكنك اختيار الاستلام من فرع شارع 9 مجاناً بدون أي رسوم.',
        },
        {
          q: 'كيف أضمن وصول المندوب لعنواني بدقة؟',
          a: 'أثناء تأكيد الطلب يمكنك كتابة العنوان يدوياً وتثبيت الدبوس على خريطة الموقع المباشرة ليصل المندوب لبابك مباشرة.',
        },
        {
          q: 'هل يمكنني تعديل الإضافات وحجم البرجر؟',
          a: 'نعم، كل ساندوتش يتيح لك اختيار الحجم (سنجل أو دابل أو تريبل) مع إضافة الجبن أو البيكون أو الهاليبنو أو الصوصات.',
        },
        {
          q: 'ما هي طرق الدفع المتاحة حالياً؟',
          a: 'الدفع متاح نقداً عند الاستلام سواء للتوصيل المنزلي أو عند الاستلام من الفرع.',
        },
        {
          q: 'هل يمكنني إلغاء الطلب بعد إرساله؟',
          a: 'نعم، يمكنك إلغاء الطلب فوراً من صفحة طلباتي طالما حالته قيد الانتظار قبل بدء التحضير.',
        },
      ]
    : [
        {
          q: 'How long does preparation and delivery take in Maadi?',
          a: 'Every order is cooked fresh to order in 15 to 25 minutes and dispatched immediately across Maadi.',
        },
        {
          q: 'What is the delivery fee and is branch pickup available?',
          a: 'Delivery within Maadi is a flat 35 EGP. Branch pickup from Street 9 is always free.',
        },
        {
          q: 'How does the map location pin work?',
          a: 'During checkout, type your street details and drop a pin on the interactive map so the courier reaches your exact building.',
        },
        {
          q: 'Can I customize patty size and toppings?',
          a: 'Yes. Each burger supports single, double, or triple patties plus optional cheese, bacon, jalapeños, and house sauces.',
        },
        {
          q: 'Which payment methods are supported?',
          a: 'Cash on delivery and cash at branch pickup are supported for all orders.',
        },
        {
          q: 'Can I cancel my order after placing it?',
          a: 'Yes. You can cancel anytime from your My Orders page while the order status is still pending.',
        },
      ]

  return (
    <div className="bg-surface-0 transition-colors duration-200">
      {/* Social Proof & Risk Reversal */}
      <section
        aria-label={isArabic ? 'الضمانات وآراء العملاء' : 'Guarantees and Reviews'}
        className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
      >
        {/* Risk Reversal Row */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: BASE_EASE }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
        >
          {guarantees.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 hover:border-ninja-red/40 dark:hover:border-ninja-red/40 shadow-card dark:shadow-none rounded-2xl p-6 flex flex-col gap-3 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-ninja-red/10 dark:bg-ninja-red/20 border border-ninja-red/20 dark:border-ninja-red/30 flex items-center justify-center text-ninja-red dark:text-ninja-yellow">
                  <Icon size={20} weight="bold" />
                </div>
                <h3 className="title-2 text-ninja-dark dark:text-white">{item.title}</h3>
                <p className="body-6 text-gray-600 dark:text-white/65">{item.desc}</p>
              </div>
            )
          })}
        </motion.div>

        {/* Social Proof (Marked Placeholders per B8) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
          whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: BASE_EASE }}
          className="space-y-6"
        >
          <div className="max-w-[680px] space-y-2">
            <span className="caption-3 uppercase tracking-wider text-ninja-red dark:text-ninja-yellow block">
              {isArabic ? 'آراء العملاء' : 'Customer proof'}
            </span>
            <h2 className="heading-3 text-ninja-dark dark:text-white">
              {isArabic ? 'تجربة طلب يعتمد عليها أهل المعادي' : 'Trusted by Maadi burger regulars'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {testimonials.map((item, i) => (
              <article
                key={i}
                className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 shadow-card dark:shadow-none rounded-2xl p-2"
              >
                <div className="bg-gray-50 dark:bg-[#1F1F1F] rounded-lg p-6 flex flex-col justify-between gap-6 h-full">
                  <div className="space-y-3">
                    <Quotes size={24} weight="fill" className="text-ninja-red/80 dark:text-ninja-yellow/80" />
                    <p className="body-2 text-ninja-dark dark:text-white/90">{item.quote}</p>
                  </div>
                  <div className="border-t border-gray-200 dark:border-white/10 pt-4 flex items-center justify-between">
                    <span className="title-4 text-ninja-dark dark:text-white">{item.author}</span>
                    <span className="caption-4 text-gray-500 dark:text-white/50">{item.area}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* FAQ Section (A2 + A7 AEO) */}
      <section
        aria-label={isArabic ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
        className="py-16 sm:py-20 border-t border-gray-200 dark:border-white/10 bg-gray-100/70 dark:bg-[#181818]/40"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-[680px] space-y-2">
            <span className="caption-3 uppercase tracking-wider text-ninja-red dark:text-ninja-yellow block">
              {isArabic ? 'الأسئلة الشائعة' : 'FAQ'}
            </span>
            <h2 className="heading-3 text-ninja-dark dark:text-white">
              {isArabic ? 'كل ما تحتاج معرفته قبل الطلب' : 'Common questions before you order'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm dark:shadow-none"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1F1F1F] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
                  >
                    <span className="title-3 text-ninja-dark dark:text-white">{faq.q}</span>
                    <CaretDown
                      size={18}
                      weight="bold"
                      className={cn(
                        'text-gray-500 dark:text-white/60 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen && 'rotate-180 text-ninja-red dark:text-ninja-yellow'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 pt-1 border-t border-gray-200 dark:border-white/10">
                      <p className="body-6 text-gray-600 dark:text-white/70">{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA (A2: identical to top primary CTA) */}
      <section
        aria-label={isArabic ? 'ابدأ طلبك' : 'Final call to action'}
        className="py-16 sm:py-20 border-t border-ninja-red/20 bg-gradient-to-br from-ninja-red to-ninja-red-dark text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-6">
          <div className="max-w-[680px] space-y-3">
            <h2 className="heading-2 text-white">
              {isArabic
                ? 'جاهز لأقوى سماش برجر في المعادي؟'
                : 'Ready for fresh smash burgers in Maadi?'}
            </h2>
            <p className="body-3 text-white/85">
              {isArabic
                ? 'تصفح القائمة الآن، خصص ساندوتشك، واستلم طلبك ساخناً في دقائق.'
                : 'Browse the live menu, customize your burger, and get it hot to your door.'}
            </p>
          </div>
          <a
            href="#menu"
            className="button-md inline-flex items-center gap-2 bg-white hover:bg-gray-100 active:scale-[0.98] text-ninja-red font-bold px-5 py-3 rounded-xl shadow-lg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-ninja-red"
          >
            <span>{t.orderNow}</span>
            <ArrowUp size={18} weight="bold" />
          </a>
        </div>
      </section>
    </div>
  )
}
