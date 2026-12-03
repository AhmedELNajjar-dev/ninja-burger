'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTranslation } from '@/lib/useTranslation'

/**
 * B11 Mandatory Tagline Reveal Section:
 * - Minimum 2 lines of text, max-width 680px.
 * - Words start at ~30% opacity and transition individually in reading order
 *   as they cross the viewport trigger line using a rAF-throttled scroll listener.
 * - Under prefers-reduced-motion, all words render at full opacity immediately.
 */
export function TaglineRevealSection() {
  const { isArabic } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [activeWordCount, setActiveWordCount] = useState(0)

  const lines = isArabic
    ? [
        'نحضر كل ساندوتش عند الطلب فقط',
        'بلحم طازج، خبز محمص، وتوصيل سريع في المعادي.',
      ]
    : [
        'Every burger is smashed to order on hot iron',
        'with fresh beef, toasted buns, and fast Maadi delivery.',
      ]

  const allWords = lines.flatMap((line, lineIndex) => {
    const words = line.split(' ')
    return words.map((word, wordIndex) => ({
      word,
      isLineBreak: wordIndex === words.length - 1 && lineIndex < lines.length - 1,
    }))
  })

  useEffect(() => {
    if (shouldReduceMotion) {
      setActiveWordCount(allWords.length)
      return
    }

    let rafId = 0

    const updateProgress = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportHeight = window.innerHeight

      // Trigger range: starts revealing when section top enters 82% of viewport,
      // completes when section top reaches 30% of viewport.
      const startY = viewportHeight * 0.82
      const endY = viewportHeight * 0.30
      const rawProgress = (startY - rect.top) / (startY - endY)
      const clamped = Math.max(0, Math.min(1, rawProgress))
      const count = Math.round(clamped * allWords.length)
      setActiveWordCount(count)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        updateProgress()
        rafId = 0
      })
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [shouldReduceMotion, allWords.length])

  return (
    <section
      ref={sectionRef}
      aria-label={isArabic ? 'رسالتنا' : 'Our Craft'}
      className="bg-gradient-to-br from-red-50 via-amber-50/40 to-white dark:from-[#1C0606] dark:via-[#131209] dark:to-[#000000] py-20 sm:py-24 border-y border-ninja-red/20 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[680px]">
          <div className="w-12 h-1.5 rounded-full bg-ninja-red mb-6" aria-hidden="true" />
          <p className="heading-3 text-ninja-dark dark:text-white leading-snug">
            {allWords.map((item, idx) => {
              const isRevealed = shouldReduceMotion || idx < activeWordCount
              return (
                <React.Fragment key={`${item.word}-${idx}`}>
                  <span
                    className="inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ opacity: isRevealed ? 1 : 0.28 }}
                  >
                    {item.word}
                  </span>
                  {item.isLineBreak ? <br /> : ' '}
                </React.Fragment>
              )
            })}
          </p>
        </div>
      </div>
    </section>
  )
}
