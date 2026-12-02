export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-surface-0">
      {/* Floating Navbar Skeleton */}
      <div className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center">
        <div className="h-12 w-full max-w-2xl rounded-2xl bg-surface-2 border border-gray-200 dark:border-white/10 animate-pulse" />
      </div>

      {/* Hero Section Skeleton */}
      <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="h-7 w-56 rounded-full bg-surface-3 animate-pulse" />
          <div className="h-14 w-full max-w-[540px] rounded-xl bg-surface-3 animate-pulse" />
          <div className="h-5 w-full max-w-[460px] rounded-lg bg-surface-3 animate-pulse" />
          <div className="h-12 w-40 rounded-xl bg-ninja-red/30 animate-pulse" />
        </div>
        <div className="lg:col-span-5">
          <div className="h-80 w-full rounded-2xl bg-surface-2 border border-gray-200 dark:border-white/10 animate-pulse" />
        </div>
      </div>

      {/* Menu Section Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200 dark:border-white/10">
        <div className="space-y-2 mb-6">
          <div className="h-4 w-24 rounded bg-surface-3 animate-pulse" />
          <div className="h-9 w-48 rounded-lg bg-surface-3 animate-pulse" />
        </div>

        {/* Category Tabs Skeleton */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-28 rounded-xl shrink-0 bg-surface-2 border border-gray-200 dark:border-white/10 animate-pulse"
            />
          ))}
        </div>

        {/* Menu Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-surface-2 rounded-2xl p-2 border border-gray-200 dark:border-white/10 flex flex-col"
            >
              <div className="h-48 w-full rounded-lg bg-surface-3 animate-pulse" />
              <div className="p-4 space-y-4">
                <div className="h-6 w-3/4 rounded bg-surface-3 animate-pulse" />
                <div className="h-4 w-full rounded bg-surface-3 animate-pulse" />
                <div className="flex items-center justify-between pt-2">
                  <div className="h-7 w-20 rounded bg-surface-3 animate-pulse" />
                  <div className="h-10 w-28 rounded-xl bg-ninja-red/30 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
