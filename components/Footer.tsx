'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/lib/useTranslation';
import {
  MapPin,
  Phone,
  Envelope,
  Clock,
  FacebookLogo,
  InstagramLogo,
  WhatsappLogo,
  ShieldCheck,
  Heart,
} from '@phosphor-icons/react';

export function Footer() {
  const { t, isArabic } = useTranslation();

  return (
    <footer
      className="bg-[#000000] text-white border-t border-white/10 pt-12 pb-8"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Col 1: Brand Info & Accreditation */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">🥷</span>
              <span className="heading-6 text-white">
                NINJA <span className="text-ninja-yellow">BURGER</span>
              </span>
            </Link>
            <p className="caption-2 text-white/60">
              {isArabic
                ? 'برجر سماش مشوي على الصاج في المعادي. مكونات طازجة 100%، صوصات خاصة، وتوصيل سريع.'
                : 'Charcoal seared smash burgers in Maadi. 100% fresh ingredients, house sauces, and fast delivery.'}
            </p>

            {/* Commercial Badges */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 caption-4 text-white/65 bg-[#181818] border border-white/10 rounded-lg px-3 py-1.5">
                <ShieldCheck size={14} weight="bold" className="text-ninja-yellow shrink-0" />
                <span>{isArabic ? 'سجل تجاري:' : 'CR No:'}</span>
                <span className="font-mono text-white">184920</span>
              </div>
              <div className="flex items-center gap-2 caption-4 text-white/65 bg-[#181818] border border-white/10 rounded-lg px-3 py-1.5">
                <ShieldCheck size={14} weight="bold" className="text-ninja-yellow shrink-0" />
                <span>{isArabic ? 'بطاقة ضريبية:' : 'Tax ID:'}</span>
                <span className="font-mono text-white">683-912-450</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://facebook.com/your-page-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181818] border border-white/10 hover:border-white/30 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookLogo size={16} weight="bold" />
              </a>
              <a
                href="https://instagram.com/your-page-placeholder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181818] border border-white/10 hover:border-white/30 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramLogo size={16} weight="bold" />
              </a>
              <a
                href="https://wa.me/201008427736"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#181818] border border-white/10 hover:border-emerald-500/50 flex items-center justify-center text-white transition-colors duration-300"
                aria-label="WhatsApp Support"
              >
                <WhatsappLogo size={16} weight="bold" />
              </a>
            </div>
          </div>

          {/* Col 2: Working Hours */}
          <div className="space-y-3">
            <h4 className="title-4 text-white flex items-center gap-2">
              <Clock size={16} weight="bold" className="text-ninja-yellow" />
              <span>{t.workingHours}</span>
            </h4>
            <div className="caption-2 text-white/60 space-y-2">
              <p className="flex justify-between border-b border-white/10 pb-2">
                <span>{isArabic ? 'السبت إلى الأربعاء:' : 'Sat to Wed:'}</span>
                <span className="text-white font-mono" dir="ltr">12:00 PM – 02:00 AM</span>
              </p>
              <p className="flex justify-between border-b border-white/10 pb-2">
                <span>{isArabic ? 'الخميس والجمعة:' : 'Thu & Fri:'}</span>
                <span className="text-white font-mono" dir="ltr">12:00 PM – 03:30 AM</span>
              </p>
              <p className="caption-4 text-ninja-yellow pt-1">
                {isArabic ? 'توصيل مستمر طوال ساعات العمل' : 'Continuous delivery during open hours'}
              </p>
            </div>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-3">
            <h4 className="title-4 text-white flex items-center gap-2">
              <MapPin size={16} weight="bold" className="text-ninja-yellow" />
              <span>{t.contactUs}</span>
            </h4>
            <ul className="caption-2 text-white/65 space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={16} weight="bold" className="text-ninja-red shrink-0 mt-0.5" />
                <span>{t.locationDesc}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} weight="bold" className="text-ninja-red shrink-0" />
                <a href="tel:01008427736" className="text-white hover:text-ninja-yellow transition-colors font-mono" dir="ltr">
                  01008427736
                </a>
              </li>
              <li className="flex items-center gap-2">
                <WhatsappLogo size={16} weight="bold" className="text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/201008427736"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-400 transition-colors font-mono"
                  dir="ltr"
                >
                  +20 100 842 7736
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Envelope size={16} weight="bold" className="text-ninja-red shrink-0" />
                <a href="mailto:info@ninjaburger-placeholder.com" className="hover:text-ninja-yellow transition-colors font-mono caption-5" dir="ltr">
                  info@ninjaburger-placeholder.com
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="space-y-3">
            <h4 className="title-4 text-white flex items-center gap-2">
              <ShieldCheck size={16} weight="bold" className="text-ninja-yellow" />
              <span>{t.quickLinks}</span>
            </h4>
            <ul className="caption-2 text-white/65 space-y-2">
              <li>
                <Link href="/#menu" className="hover:text-white transition-colors">
                  {isArabic ? 'قائمة البرجر والوجبات' : 'Burgers & Meals'}
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  {isArabic ? 'تتبع طلباتي' : 'Track My Orders'}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  {isArabic ? 'حسابي الشخصي' : 'My Account'}
                </Link>
              </li>
            </ul>
            <div className="p-3 bg-[#181818] rounded-xl border border-white/10 caption-5 text-white/60">
              {isArabic
                ? 'لحوم بلدية طازجة يومياً 100% بدون إضافات مصنعة.'
                : '100% fresh local beef prepared daily with no artificial fillers.'}
            </div>
          </div>

          {/* Col 5: Legal & Policies */}
          <div className="space-y-3">
            <h4 className="title-4 text-white flex items-center gap-2">
              <ShieldCheck size={16} weight="bold" className="text-ninja-red" />
              <span>{t.policiesTitle}</span>
            </h4>
            <ul className="caption-2 text-white/65 space-y-2">
              <li>
                <Link href="/terms" className="hover:text-ninja-yellow transition-colors">
                  {isArabic ? 'شروط الاستخدام والخدمة' : 'Terms of Service'}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-ninja-yellow transition-colors">
                  {isArabic ? 'سياسة الخصوصية وأمان البيانات' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link href="/refunds" className="hover:text-ninja-yellow transition-colors">
                  {isArabic ? 'سياسة الإلغاء والاسترجاع' : 'Refund & Cancellation'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className={`border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between caption-4 text-white/45 gap-3 text-center ${isArabic ? 'sm:text-right' : 'sm:text-left'}`}>
          <p>
            {isArabic
              ? `© ${new Date().getFullYear()} نينجا برجر. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} Ninja Burger. All rights reserved.`}
          </p>
          <p className="flex items-center justify-center gap-1">
            <span>{isArabic ? 'صُنع بعناية' : 'Crafted with'}</span>
            <Heart size={14} weight="fill" className="text-ninja-red inline" />
            <span>{isArabic ? 'لعشاق البرجر في المعادي' : 'for Maadi burger lovers'}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
