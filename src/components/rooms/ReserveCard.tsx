import { useState } from 'react'
import { Gem, Flag, ChevronDown } from 'lucide-react'

interface ReserveCardProps {
  pricePerNight?: number
  originalPricePerNight?: number
  priceText: string
  rating: number
  reviewCount?: number
  rareFindText?: string
  checkIn: string
  checkOut: string
  onCheckInChange: (val: string) => void
  onCheckOutChange: (val: string) => void
  onReserve?: (payload: {
    checkIn: string
    checkOut: string
    guests: number
  }) => void
  onReport?: () => void
}

function formatShortDate(iso: string) {
  const [year, month, day] = iso.split('-')
  if (!year || !month || !day) return iso
  return `${Number(month)}/${Number(day)}/${year}`
}

export default function ReserveCard({
  pricePerNight = 121,
  originalPricePerNight,
  priceText,
  rating,
  reviewCount = 843,
  rareFindText = 'Rare find! This place is usually booked',
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
  onReserve,
  onReport,
}: ReserveCardProps) {
  const [guests, setGuests] = useState(1)
  const [reserved, setReserved] = useState(false)
  const [reported, setReported] = useState(false)

  const nights = Math.max(
    1,
    Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
        (1000 * 60 * 60 * 24),
    ) || 2,
  )

  const currentTotal = pricePerNight * nights
  const originalTotal = originalPricePerNight
    ? originalPricePerNight * nights
    : Math.round(currentTotal * 1.18)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setReserved(true)
    onReserve?.({ checkIn, checkOut, guests })
  }

  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <div className="flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-4 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:px-5">
        <Gem size={20} className="shrink-0 fill-pink-500 text-pink-600" />
        <p className="text-[14px] font-semibold text-[#222222]">
          {rareFindText}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)] sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-[18px] text-[#717171] line-through">
              ${originalTotal}
            </span>
            <span className="text-[22px] font-semibold text-[#222222] underline underline-offset-2">
              ${currentTotal}
            </span>
            <span className="text-[14px] text-[#717171]">
              for {nights} nights
            </span>
          </div>
          <span className="sr-only">
            {rating.toFixed(2)} · {reviewCount} reviews · {priceText}
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-400">
          <div className="grid grid-cols-1 divide-y divide-gray-400 border-b border-gray-400 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <label className="relative block px-3.5 py-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                Check-in
              </span>
              <span className="mt-0.5 block text-[14px] text-[#222222]">
                {formatShortDate(checkIn)}
              </span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => onCheckInChange(e.target.value)}
                aria-label="Check-in date"
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </label>

            <label className="relative block px-3.5 py-2.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#222222]">
                Checkout
              </span>
              <span className="mt-0.5 block text-[14px] text-[#222222]">
                {formatShortDate(checkOut)}
              </span>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => onCheckOutChange(e.target.value)}
                aria-label="Checkout date"
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </label>
          </div>

          <label className="relative block px-3.5 py-2.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#222222]">
              Guests
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-0.5 w-full appearance-none bg-transparent pr-6 text-[14px] text-[#222222] focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'guest' : 'guests'}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#222222]"
            />
          </label>
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-full bg-[#E00B41] py-3.5 text-[16px] font-semibold text-white transition hover:bg-[#C60A3A]"
        >
          {reserved ? 'Reserved (Demo)' : 'Reserve'}
        </button>

        <p className="text-center text-[13px] text-[#717171]">
          You won&apos;t be charged yet
        </p>
      </form>

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => {
            setReported(true)
            onReport?.()
          }}
          className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-[#717171] underline underline-offset-4 hover:text-[#222222]"
        >
          <Flag size={14} />
          <span>{reported ? 'Reported (Demo)' : 'Report this listing'}</span>
        </button>
      </div>
    </aside>
  )
}
