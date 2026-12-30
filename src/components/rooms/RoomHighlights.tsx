import { useId, useState } from 'react'
import { Info, X } from 'lucide-react'

interface RoomHighlightsProps {
  rating: number
  reviewCount?: number
  hostName?: string
  hostAvatar: string
  hostYears?: number
  isSuperhost?: boolean
}

const LEFT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-left-laurel-32-3x.d074c7557225d2a0f3f1289a3dde7a7d.png?im_w=120'

const RIGHT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-right-laurel-32-3x.f972b95c999d29e144d9ef970585906d.png?im_w=120'

function SuperhostRibbonIcon() {
  const gradientId = useId()

  return (
    <svg
      viewBox="0 0 20 22"
      className="h-[22px] w-[20px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF385C" />
          <stop offset="100%" stopColor="#C8194E" />
        </linearGradient>
      </defs>

      <path
        d="M4 2.25C4 1.56 4.56 1 5.25 1H14.75C15.44 1 16 1.56 16 2.25V19.6C16 20.52 14.98 21.07 14.21 20.56L10 17.78L5.79 20.56C5.02 21.07 4 20.52 4 19.6V2.25Z"
        fill={`url(#${gradientId})`}
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function RoomHighlights({
  rating,
  reviewCount = 139,
  hostName = 'Ni',
  hostAvatar,
  hostYears = 4,
  isSuperhost = true,
}: RoomHighlightsProps) {
  const [showSummaryInfo, setShowSummaryInfo] = useState(false)

  return (
    <div className="space-y-6">
      {/* 1. Guest favorite: < lg = 3-col strip, lg+ = bordered card */}
      <div className="grid grid-cols-3 items-center divide-x divide-[#DDDDDD] border-y border-[#DDDDDD] bg-white py-5 lg:flex lg:justify-between lg:gap-4 lg:divide-x-0 lg:rounded-2xl lg:border lg:px-6">
        {/* Compact rating col */}
        <div className="flex flex-col items-center justify-center px-2 text-center lg:hidden">
          <div className="text-[16px] font-bold leading-none text-[#222222]">
            {rating.toFixed(2)}
          </div>
          <div className="mt-1.5 text-[10px] tracking-tight text-[#222222]">
            ★★★★★
          </div>
        </div>

        {/* Center Guest favorite + desktop copy */}
        <div className="flex items-center justify-center gap-5 px-2 lg:justify-start lg:px-0">
          <div className="flex items-center gap-1.5">
            <img
              src={LEFT_LAUREL_URL}
              alt=""
              aria-hidden="true"
              className="h-8 w-[18px] shrink-0 object-contain"
            />
            <div className="text-center text-[15px] font-semibold leading-[1.15] text-[#222222]">
              <div>Guest</div>
              <div>favorite</div>
            </div>
            <img
              src={RIGHT_LAUREL_URL}
              alt=""
              aria-hidden="true"
              className="h-8 w-[18px] shrink-0 object-contain"
            />
          </div>

          <p className="hidden max-w-[260px] text-[14px] font-semibold leading-snug text-[#222222] lg:block">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>

        {/* Compact reviews col */}
        <div className="flex flex-col items-center justify-center px-2 text-center lg:hidden">
          <div className="text-[16px] font-bold leading-none text-[#222222]">
            {reviewCount}
          </div>
          <div className="mt-1 text-[11px] font-medium text-[#222222] underline underline-offset-2">
            Reviews
          </div>
        </div>

        {/* Desktop rating + reviews */}
        <div className="hidden items-center gap-6 lg:flex">
          <div className="text-center">
            <div className="text-[18px] font-bold leading-none text-[#222222]">
              {rating.toFixed(2)}
            </div>
            <div className="mt-1.5 text-[11px] tracking-wider text-[#222222]">
              ★★★★★
            </div>
          </div>

          <div className="h-8 w-px bg-[#DDDDDD]" />

          <div className="text-center">
            <div className="text-[18px] font-bold leading-none text-[#222222]">
              {reviewCount}
            </div>
            <div className="mt-1 text-[12px] font-semibold text-[#222222] underline underline-offset-2">
              Reviews
            </div>
          </div>
        </div>
      </div>

      {/* 2. Highlights list */}
      <div className="space-y-5 border-b border-[#DDDDDD] pb-6">
        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-[24px]"
            aria-hidden="true"
          >
            🗺️
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-[#222222]">
              Near Walking Street
            </h3>
            <p className="mt-0.5 text-[14px] text-[#717171]">
              A nearby 7-Eleven is about a 300-meter walk, and Walking Street is
              about 1.5 km away.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-[24px]"
            aria-hidden="true"
          >
            🏊
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-[#222222]">
              Private pool
            </h3>
            <p className="mt-0.5 text-[14px] text-[#717171]">
              Swim in a private pool with access all year and at any time of
              day.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-[24px]"
            aria-hidden="true"
          >
            💬
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-[#222222]">
              Attentive hosting from {hostName}
            </h3>
            <p className="mt-0.5 text-[14px] text-[#717171]">
              Several guests praise {hostName}&apos;s quick, helpful
              communication and attentive hosting.
            </p>
          </div>
        </div>

        {/* 3. Hosted by row */}
        <div className="flex items-center gap-4 pt-2">
          <div className="relative h-12 w-12 shrink-0">
            <img
              src={hostAvatar}
              alt={hostName}
              className="h-12 w-12 rounded-full object-cover"
            />
            {isSuperhost && (
              <span className="pointer-events-none absolute -bottom-1 -right-1">
                <SuperhostRibbonIcon />
              </span>
            )}
          </div>
          <div>
            <div className="text-[15px] font-semibold text-[#222222]">
              Hosted by {hostName}
            </div>
            <div className="text-[13px] text-[#717171]">
              {isSuperhost ? 'Superhost' : 'Host'} · {hostYears} years hosting
            </div>
          </div>
        </div>

        {/* Learn more about summaries */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowSummaryInfo((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-3 text-[13px] text-[#717171] underline underline-offset-4 hover:text-[#222222]"
          >
            <Info size={16} className="text-[#222222]" />
            <span>Learn more about summaries</span>
          </button>

          {showSummaryInfo && (
            <div className="mt-3 flex items-start justify-between gap-3 rounded-xl bg-gray-50 p-3.5 text-[13px] text-[#717171]">
              <p>
                Highlights and descriptions are summarized from listing details
                and guest review themes for quick reading.
              </p>
              <button
                type="button"
                onClick={() => setShowSummaryInfo(false)}
                aria-label="Dismiss"
                className="cursor-pointer text-[#222222]"
              >
                <X size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
