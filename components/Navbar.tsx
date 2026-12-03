'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ShoppingCart,
  User,
  SignOut,
  ShieldCheck,
  Globe,
} from '@phosphor-icons/react';
import { cn } from './ui/cn';
import { ThemeToggle } from './ui/ThemeToggle';
import { useCartStore } from '@/store/cartStore';
import { createClient } from '@/lib/supabase/client';
import { useTranslation } from '@/lib/useTranslation';
import type { Profile } from '@/types';

interface NavbarProps {
  profile?: Profile | null;
}

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({ profile }: NavbarProps = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, isArabic, toggleLanguage } = useTranslation();
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    useCartStore.getState().clearCart();
    setMobileMenuOpen(false);
    router.refresh();
    window.location.href = '/';
  };

  const firstName = profile?.full_name?.split(' ')[0] ?? '';

  const navLinks = [
    { href: '/', label: t.menu, active: pathname === '/' },
    ...(profile
      ? [{ href: '/orders', label: t.myOrders, active: pathname.startsWith('/orders') }]
      : []),
    ...(profile?.role === 'admin'
      ? [{ href: '/admin', label: t.adminDashboard, active: pathname.startsWith('/admin'), isAdmin: true }]
      : []),
  ];

  // Cap stagger total sequence at 400ms per B7
  const getStaggerDelay = (index: number) => Math.min(index * 0.06, 0.4);

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-2.5 sm:px-3 pointer-events-none flex justify-center">
        <div
          className={cn(
            'pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 px-2.5 sm:px-4 py-2 rounded-2xl border backdrop-blur-xl transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] w-full md:w-auto max-w-full',
            isScrolled
              ? 'bg-white/95 dark:bg-[#181818]/95 border-ninja-red/25 dark:border-ninja-red/30 shadow-lg'
              : 'bg-white/85 dark:bg-[#181818]/80 border-ninja-red/15 dark:border-white/10 shadow-sm dark:shadow-none'
          )}
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 rounded-lg px-1 sm:px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
          >
            <span className="text-lg sm:text-xl leading-none select-none shrink-0" aria-hidden="true">
              🥷
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight truncate text-ninja-dark dark:text-white">
              NINJA <span className="text-ninja-red dark:text-ninja-yellow">BURGER</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.active ? 'page' : undefined}
                className={cn(
                  'title-4 px-3 py-2 rounded-lg transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow',
                  link.active
                    ? 'bg-ninja-red text-white shadow-sm'
                    : 'text-gray-600 dark:text-white/70 hover:text-ninja-red dark:hover:text-white hover:bg-ninja-red/5 dark:hover:bg-white/5',
                  link.isAdmin && 'text-ninja-red dark:text-ninja-yellow'
                )}
              >
                {link.isAdmin && <ShieldCheck size={16} weight="bold" />}
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeToggle className="p-1.5 sm:px-2.5 sm:py-2" />

            <button
              type="button"
              onClick={toggleLanguage}
              className="button-xsm flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-[#272727] dark:hover:bg-[#313131] active:scale-[0.98] text-ninja-dark dark:text-white border border-gray-200 dark:border-white/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
              title={isArabic ? 'Switch language to English' : 'التحويل إلى اللغة العربية'}
            >
              <Globe size={16} weight="bold" className="text-ninja-red dark:text-ninja-yellow shrink-0" />
              <span className="hidden sm:inline">{t.langButtonText}</span>
              <span className="sm:hidden">{isArabic ? 'EN' : 'ع'}</span>
            </button>

            <button
              type="button"
              onClick={() => useCartStore.setState({ isCartOpen: true })}
              aria-label={t.cart}
              title={t.cart}
              className="relative p-1.5 sm:p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-[#272727] dark:hover:bg-[#313131] active:scale-[0.98] text-ninja-dark dark:text-white border border-gray-200 dark:border-white/10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
            >
              <ShoppingCart size={18} weight="bold" className="sm:w-5 sm:h-5" />
              {totalItems > 0 && (
                <span className="caption-3 absolute -top-1.5 -end-1.5 bg-ninja-red text-white min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {profile ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="title-4 bg-gray-100 dark:bg-[#272727] border border-gray-200 dark:border-white/10 px-3 py-2 rounded-lg flex items-center gap-1.5 text-ninja-dark dark:text-white">
                  <User size={16} weight="bold" className="text-ninja-red dark:text-ninja-yellow" />
                  <span>{firstName}</span>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label={t.logout}
                  title={t.logout}
                  className="p-2 rounded-lg text-gray-600 dark:text-white/70 hover:text-ninja-dark dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
                >
                  <SignOut size={18} weight="bold" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/login"
                  className="button-sm bg-ninja-red hover:bg-ninja-red-dark active:scale-[0.98] text-white px-3 py-2 rounded-lg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
                >
                  {t.login}
                </Link>
              </div>
            )}

            {/* Animated menu toggle (B7) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-[#272727] dark:hover:bg-[#313131] border border-gray-200 dark:border-white/10 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
            >
              <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
              <div className="w-4 h-3 relative flex flex-col justify-between">
                <span
                  className={cn(
                    'block h-0.5 w-full bg-ninja-dark dark:bg-white rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center',
                    mobileMenuOpen ? 'translate-y-[5px] rotate-45' : ''
                  )}
                />
                <span
                  className={cn(
                    'block h-0.5 w-full bg-ninja-dark dark:bg-white rounded-full transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  )}
                />
                <span
                  className={cn(
                    'block h-0.5 w-full bg-ninja-dark dark:bg-white rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center',
                    mobileMenuOpen ? '-translate-y-[5px] -rotate-45' : ''
                  )}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full-height blurred mobile drawer (B7) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: BASE_EASE }}
            className="fixed inset-0 z-40 md:hidden bg-white/95 dark:bg-[#000000]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: getStaggerDelay(idx),
                    ease: BASE_EASE,
                  }}
                >
                  <Link
                    href={link.href}
                    aria-current={link.active ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'heading-5 flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors duration-300',
                      link.active
                        ? 'bg-gray-100 dark:bg-[#1F1F1F] border-gray-300 dark:border-white/15 text-ninja-dark dark:text-white'
                        : 'bg-white dark:bg-[#181818] border-gray-200 dark:border-white/10 text-gray-700 dark:text-white/80 hover:text-ninja-dark dark:hover:text-white'
                    )}
                  >
                    {link.isAdmin && <ShieldCheck size={20} weight="bold" className="text-ninja-red dark:text-ninja-yellow" />}
                    <span>{link.label}</span>
                  </Link>
                </motion.div>
              ))}

              {!profile && (
                <>
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: getStaggerDelay(navLinks.length),
                      ease: BASE_EASE,
                    }}
                  >
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="heading-5 flex items-center justify-center px-4 py-3 rounded-xl bg-ninja-red text-white"
                    >
                      {t.login}
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: getStaggerDelay(navLinks.length + 1),
                      ease: BASE_EASE,
                    }}
                  >
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="heading-5 flex items-center justify-center px-4 py-3 rounded-xl bg-gray-100 dark:bg-[#181818] border border-gray-200 dark:border-white/15 text-ninja-dark dark:text-white"
                    >
                      {t.register}
                    </Link>
                  </motion.div>
                </>
              )}
            </nav>

            {profile && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: BASE_EASE }}
                className="border-t border-gray-200 dark:border-white/10 pt-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-2 text-ninja-dark dark:text-white">
                  <User size={20} weight="bold" className="text-ninja-red dark:text-ninja-yellow" />
                  <span className="title-3">{profile.full_name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="button-sm flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#272727] text-ninja-dark dark:text-white"
                >
                  <SignOut size={16} weight="bold" />
                  <span>{t.logout}</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
