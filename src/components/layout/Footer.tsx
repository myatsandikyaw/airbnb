import { useState } from 'react'
import { ChevronUp, Globe } from 'lucide-react'

export default function Footer() {
  const [language, setLanguage] = useState('English (CA)')
  const [currency, setCurrency] = useState('$ CAD')
  const [openSupportMenu, setOpenSupportMenu] = useState(false)

  const cycleLanguage = () => {
    const options = ['English (CA)', 'English (US)', 'မြန်မာ']
    setLanguage(options[(options.indexOf(language) + 1) % options.length])
  }

  const cycleCurrency = () => {
    const options = ['$ CAD', '$ USD', 'MMK']
    setCurrency(options[(options.indexOf(currency) + 1) % options.length])
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-gray-200 bg-[#F7F7F7] text-[12px] text-[#222222]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-2 px-4 py-3 sm:px-6 md:flex-row md:justify-between md:px-10 md:py-3.5">
        {/* Left: Copyright & Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 md:justify-start">
          <span>© 2024 Airbnb, Inc.</span>
          <span aria-hidden="true">·</span>
          <a href="/privacy" className="hover:underline">
            Privacy
          </a>
          <span aria-hidden="true">·</span>
          <a href="/terms" className="hover:underline">
            Terms
          </a>
          <span aria-hidden="true">·</span>
          <a href="/sitemap" className="hover:underline">
            Sitemap
          </a>
        </div>

        {/* Right: Locale, Currency & Support Popover */}
        <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-semibold sm:gap-x-5 md:justify-end">
          <button
            type="button"
            onClick={cycleLanguage}
            className="inline-flex cursor-pointer items-center gap-1.5 hover:underline"
          >
            <Globe size={14} strokeWidth={2} />
            <span>{language}</span>
          </button>

          <button
            type="button"
            onClick={cycleCurrency}
            className="cursor-pointer hover:underline"
          >
            {currency}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenSupportMenu((prev) => !prev)}
              aria-expanded={openSupportMenu}
              className="inline-flex cursor-pointer items-center gap-1 hover:underline"
            >
              <span>Support &amp; resources</span>
              <ChevronUp
                size={14}
                strokeWidth={2}
                className={`transition-transform ${
                  openSupportMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openSupportMenu && (
              <div className="absolute bottom-full right-0 mb-3 w-52 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                <a
                  href="/help"
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-gray-800 hover:bg-gray-100"
                >
                  Help Center
                </a>
                <a
                  href="/aircover"
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-gray-800 hover:bg-gray-100"
                >
                  AirCover
                </a>
                <a
                  href="/safety"
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-gray-800 hover:bg-gray-100"
                >
                  Safety information
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
