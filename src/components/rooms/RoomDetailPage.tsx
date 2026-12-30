import { useEffect, useRef, useState } from 'react'
import RoomHighlights from './RoomHighlights'
import { RoomBottomSections, RoomTopSections } from './RoomSections'

interface RoomDetailPageProps {
  title?: string
  locationLabel?: string
  hostName?: string
  hostAvatar?: string
  hostYears?: number
  isSuperhost?: boolean
  rating?: number
  reviewCount?: number
  originalTotalPrice?: number
  totalPrice?: number
  nights?: number
  images?: string[]
  initialCheckIn?: string
  initialCheckOut?: string
}

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
]

export default function RoomDetailPage({
  title = 'Entire rental unit in Pattaya',
  locationLabel = 'Pattaya, Thailand',
  hostName = 'Ni',
  hostAvatar = DEFAULT_IMAGES[0],
  hostYears = 4,
  isSuperhost = true,
  rating = 4.93,
  reviewCount = 139,
  originalTotalPrice = 286,
  totalPrice = 242,
  nights = 2,
  images = DEFAULT_IMAGES,
  initialCheckIn = '2027-03-12',
  initialCheckOut = '2027-03-14',
}: RoomDetailPageProps) {
  const [checkIn, setCheckIn] = useState(initialCheckIn)
  const [checkOut, setCheckOut] = useState(initialCheckOut)
  const [guests, setGuests] = useState(1)

  const calendarEndRef = useRef<HTMLDivElement | null>(null)
  const [isReserveSticky, setIsReserveSticky] = useState(true)

  useEffect(() => {
    const el = calendarEndRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const calendarPassedUp =
          !entry.isIntersecting && entry.boundingClientRect.top < 80
        setIsReserveSticky(!calendarPassedUp)
      },
      {
        rootMargin: '-80px 0px 0px 0px',
        threshold: 0,
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleSelectDates = (start: string, end: string) => {
    setCheckIn(start)
    setCheckOut(end)
  }

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {/* Sticky Sub-nav */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <nav className="flex items-center gap-6 text-[14px] font-semibold">
            <a href="#room-photos" className="hover:text-black">
              Photos
            </a>
            <a href="#room-amenities" className="hover:text-black">
              Amenities
            </a>
            <a href="#room-reviews" className="hover:text-black">
              Reviews
            </a>
            <a href="#room-location" className="hover:text-black">
              Location
            </a>
          </nav>

          {!isReserveSticky && (
            <div className="flex items-center gap-4">
              <div className="text-right leading-tight">
                <div className="text-[15px] font-semibold">
                  ${totalPrice}{' '}
                  <span className="text-[13px] font-normal text-[#717171]">
                    for {nights} nights
                  </span>
                </div>
                <div className="text-[12px] text-[#717171]">
                  ★ {rating.toFixed(2)} · {reviewCount} reviews
                </div>
              </div>
              <button
                type="button"
                className="cursor-pointer rounded-xl bg-[#E00B41] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#c80a3a]"
              >
                Reserve
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-8 lg:px-12">
        {/* 1. Calendar အထိ 2-column grid + Sticky Reserve card */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div id="room-photos">
              <h1 className="text-[26px] font-semibold tracking-tight">
                {title}
              </h1>
              <p className="mt-1 text-[14px] text-[#717171]">{locationLabel}</p>
            </div>

            <RoomHighlights
              rating={rating}
              reviewCount={reviewCount}
              hostName={hostName}
              hostAvatar={hostAvatar}
              hostYears={hostYears}
              isSuperhost={isSuperhost}
            />

            <RoomTopSections
              locationLabel={locationLabel}
              hostName={hostName}
              rating={rating}
              reviewCount={reviewCount}
              images={images}
              checkIn={checkIn}
              checkOut={checkOut}
              onSelectDates={handleSelectDates}
            />

            {/* Calendar အဆုံး sentinel */}
            <div ref={calendarEndRef} className="h-px w-full" />
          </div>

          <aside className="lg:col-span-4">
            <div
              className={`space-y-4 ${
                isReserveSticky ? 'lg:sticky lg:top-24' : ''
              }`}
            >
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                <div className="flex items-baseline gap-2">
                  <span className="text-[16px] text-[#717171] line-through">
                    ${originalTotalPrice}
                  </span>
                  <span className="text-[22px] font-semibold">
                    ${totalPrice}
                  </span>
                  <span className="text-[14px] text-[#717171]">
                    for {nights} nights
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-xl border border-gray-400">
                  <div className="grid grid-cols-2 divide-x divide-gray-400 border-b border-gray-400">
                    <div className="p-3">
                      <div className="text-[10px] font-bold uppercase">
                        Check-in
                      </div>
                      <div className="mt-0.5 text-[14px]">
                        {checkIn || 'Add date'}
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="text-[10px] font-bold uppercase">
                        Checkout
                      </div>
                      <div className="mt-0.5 text-[14px]">
                        {checkOut || 'Add date'}
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-[10px] font-bold uppercase">
                      Guests
                    </div>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-0.5 w-full bg-transparent text-[14px] focus:outline-none"
                    >
                      <option value={1}>1 guest</option>
                      <option value={2}>2 guests</option>
                      <option value={3}>3 guests</option>
                      <option value={4}>4 guests</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-4 w-full cursor-pointer rounded-xl bg-[#E00B41] py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#c80a3a]"
                >
                  Reserve
                </button>

                <p className="mt-3 text-center text-[13px] text-[#717171]">
                  You won&apos;t be charged yet
                </p>
              </div>

              <button
                type="button"
                className="w-full cursor-pointer text-center text-[14px] text-[#717171] underline underline-offset-4 hover:text-[#222222]"
              >
                Report this listing
              </button>
            </div>
          </aside>
        </div>

        {/* 2. GRID ပိတ်ပြီးတဲ့နောက် — 4.93 Guest favorite + reviews + map + host (screen အပြည့်) */}
        <section className="mt-12 border-t border-gray-200 pt-12">
          <RoomBottomSections
            locationLabel={locationLabel}
            hostName={hostName}
            rating={rating}
            reviewCount={reviewCount}
            images={images}
            checkIn={checkIn}
            checkOut={checkOut}
            onSelectDates={handleSelectDates}
          />
        </section>
      </main>
    </div>
  )
}
