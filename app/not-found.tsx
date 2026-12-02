import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-0 text-ninja-dark dark:text-white flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white dark:bg-[#181818] border border-gray-200 dark:border-white/10 shadow-card dark:shadow-none rounded-2xl p-2">
        <div className="bg-gray-50 dark:bg-[#1F1F1F] rounded-lg p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-xl bg-white dark:bg-[#272727] border border-gray-200 dark:border-white/10 flex items-center justify-center mx-auto text-3xl select-none">
            🥷
          </div>
          <div className="space-y-2">
            <span className="caption-3 uppercase tracking-wider text-ninja-red dark:text-ninja-yellow block">
              404
            </span>
            <h1 className="heading-4 text-ninja-dark dark:text-white">الصفحة غير موجودة</h1>
            <p className="body-6 text-gray-600 dark:text-white/65">
              يبدو أن الرابط الذي فتحته غير متاح أو تم نقله. يمكنك العودة إلى القائمة الرئيسية لطلب وجبتك.
            </p>
          </div>
          <Link
            href="/"
            className="button-md inline-flex items-center justify-center bg-ninja-red hover:bg-ninja-red-dark active:scale-[0.98] text-white px-4 py-2 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ninja-yellow"
          >
            العودة إلى القائمة
          </Link>
        </div>
      </div>
    </div>
  )
}
