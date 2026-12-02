import { createClient, createAdminClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { CheckoutModal } from '@/components/cart/CheckoutModal'
import { Footer } from '@/components/Footer'
import HomeHero from '@/components/HomeHero'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { TaglineRevealSection } from '@/components/landing/TaglineRevealSection'
import { ConversionSections } from '@/components/landing/ConversionSections'
import { MenuSectionHeader } from '@/components/menu/MenuSectionHeader'
import { getCachedMenuData } from '@/lib/menuCache'
import type { Category, MenuItem, Addon, Profile } from '@/types'

export const revalidate = 60 // ISR: revalidate menu every 60 seconds

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const supabase = createClient()

  // Fetch cached menu data and user session concurrently
  const [
    { categories: safeCategories, menuItems: safeItems, addons: safeAddons },
    { data: { user } },
  ] = await Promise.all([
    getCachedMenuData(),
    supabase.auth.getUser(),
  ])

  // Fetch profile directly via adminClient if user is logged in (avoids sequential fallback)
  let profile: Profile | null = null
  if (user) {
    const adminClient = createAdminClient()
    const { data } = await adminClient
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    profile = data
  }

  // Determine active category
  const activeCategoryId =
    searchParams.category ??
    safeCategories[0]?.id ??
    ''

  return (
    <div className="min-h-screen bg-surface-0 text-ninja-dark dark:text-white transition-colors duration-200">
      <Navbar profile={profile} />

      {/* Hero Section */}
      <HomeHero />

      {/* Problem to Solution & How It Works */}
      <HowItWorksSection />

      {/* Menu Section */}
      <section
        id="menu"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-200 dark:border-white/10"
      >
        <MenuSectionHeader />

        {/* Category Tabs — client component for interactivity */}
        <CategoryTabsWrapper
          categories={safeCategories}
          activeCategoryId={activeCategoryId}
          allItems={safeItems}
          addons={safeAddons}
          isLoggedIn={!!user}
        />
      </section>

      {/* Mandatory Tagline Reveal Section (B11) */}
      <TaglineRevealSection />

      {/* Guarantees, Social Proof, FAQ & Final CTA */}
      <ConversionSections />

      {/* Cart Drawer (client) */}
      <CartDrawer />

      {/* Checkout Modal (client) */}
      <CheckoutModal
        userName={profile?.full_name}
        userPhone={profile?.phone}
        savedAddress={profile?.saved_address}
      />

      {/* Responsive Cross-Platform Footer */}
      <Footer />
    </div>
  )
}

// ─── Inline client wrapper to handle category tab state ─────────────────────
// This is a thin server→client bridge. The actual tab UI is in CategoryTabs.tsx
import HomeClient from '@/components/HomeClient'

function CategoryTabsWrapper({
  categories,
  activeCategoryId,
  allItems,
  addons,
  isLoggedIn,
}: {
  categories: Category[]
  activeCategoryId: string
  allItems: MenuItem[]
  addons: Addon[]
  isLoggedIn: boolean
}) {
  return (
    <HomeClient
      categories={categories}
      initialCategoryId={activeCategoryId}
      allItems={allItems}
      addons={addons}
      isLoggedIn={isLoggedIn}
    />
  )
}
