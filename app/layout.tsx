import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/components/LanguageProvider'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: {
    default: 'نينجا برجر — طعم ملوش منافس | Ninja Burger',
    template: '%s | نينجا برجر',
  },
  description:
    'اطلب أشهى برجر في المعادي. سندوتشات بيف سماش وتشيكن طازجة مع توصيل سريع.',
  keywords: ['نينجا برجر', 'برجر', 'توصيل', 'المعادي', 'سندوتش', 'بيف سماش', 'Ninja Burger'],
  authors: [{ name: 'Ninja Burger' }],
  creator: 'Ninja Burger',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'
  ),
  openGraph: {
    type: 'website',
    locale: 'ar_EG',
    title: 'نينجا برجر — طعم ملوش منافس',
    description: 'اطلب أشهى برجر في المعادي. سندوتشات بيف سماش وتشيكن طازجة.',
    siteName: 'نينجا برجر',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var raw=localStorage.getItem('ninja-burger-theme');if(raw){var parsed=JSON.parse(raw);var t=parsed&&parsed.state&&parsed.state.theme;if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';return;}}document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-surface-0 text-ninja-dark dark:text-white font-sans antialiased transition-colors duration-200">
        <a href="#main-content" className="skip-link">
          انتقل إلى المحتوى الرئيسي
        </a>
        <ThemeProvider>
          <LanguageProvider>
            <main id="main-content">{children}</main>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
