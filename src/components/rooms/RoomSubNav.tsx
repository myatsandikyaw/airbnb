import { useEffect, useState } from 'react'

export type RoomSectionId = 'photos' | 'amenities' | 'reviews' | 'location'

interface ReserveBarDetail {
  visible?: boolean
  price?: number
  nights?: number
  rating?: number
  reviewCount?: number
  onReserveClick?: () => void
}

export interface RoomSubNavProps {
  activeSection?: RoomSectionId
  onSelect?: (section: RoomSectionId) => void
  showReserveBar?: boolean
}

const ITEMS: Array<{ id: RoomSectionId; label: string }> = [
  { id: 'photos', label: 'Photos' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
]

export default function RoomSubNav({
  activeSection,
  onSelect,
  showReserveBar,
}: RoomSubNavProps) {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState<RoomSectionId>(activeSection ?? 'photos')
  const [reserveBar, setReserveBar] = useState<ReserveBarDetail>({
    visible: false,
    price: 272,
    nights: 2,
    rating: 4.94,
    reviewCount: 78,
  })

  useEffect(() => {
    if (activeSection) {
      setActive(activeSection)
    }
  }, [activeSection])

  useEffect(() => {
    const syncVisibility = () => {
      setVisible(document.body.dataset.roomSubnavActive === 'true')
    }

    const onGalleryPassed = (e: Event) => {
      const detail = (e as CustomEvent<{ passed?: boolean } | undefined>).detail
      if (detail && typeof detail.passed === 'boolean') {
        setVisible(detail.passed)
      } else {
        syncVisibility()
      }
    }

    const onActiveSection = (e: Event) => {
      const detail = (e as CustomEvent<{ section?: RoomSectionId } | undefined>)
        .detail
      if (detail?.section) {
        setActive(detail.section)
      }
    }

    const onReserveBar = (e: Event) => {
      const detail = (e as CustomEvent<ReserveBarDetail | undefined>).detail
      if (detail) {
        setReserveBar((prev) => ({ ...prev, ...detail }))
      }
    }

    syncVisibility()
    window.addEventListener('room-subnav-change', syncVisibility)
    window.addEventListener('room-gallery-passed', onGalleryPassed)
    window.addEventListener('room-active-section', onActiveSection)
    window.addEventListener('room-reserve-bar', onReserveBar)

    return () => {
      window.removeEventListener('room-subnav-change', syncVisibility)
      window.removeEventListener('room-gallery-passed', onGalleryPassed)
      window.removeEventListener('room-active-section', onActiveSection)
      window.removeEventListener('room-reserve-bar', onReserveBar)
    }
  }, [])

  if (!visible) return null

  const shouldShowReserveBar = showReserveBar ?? Boolean(reserveBar.visible)

  return (
    <div className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-2 px-3 sm:h-[74px] sm:gap-4 sm:px-6 md:px-10">
        <nav
          aria-label="Room sections"
          className="flex h-full min-w-0 flex-1 items-center gap-3.5 overflow-x-auto text-[13px] font-semibold [scrollbar-width:none] sm:gap-6 sm:text-[14px] [&::-webkit-scrollbar]:hidden"
        >
          {ITEMS.map((item) => {
            const isActive = (activeSection ?? active) === item.id
            return (
              <a
                key={item.id}
                href={`#room-${item.id}`}
                onClick={(e) => {
                  setActive(item.id)
                  if (onSelect) {
                    e.preventDefault()
                    onSelect(item.id)
                  }
                }}
                className={`relative flex h-full shrink-0 items-center whitespace-nowrap transition ${
                  isActive
                    ? 'text-[#222222] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#222222]'
                    : 'text-[#717171] hover:text-[#222222]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {shouldShowReserveBar && (
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div className="hidden text-left leading-[1.2] sm:block">
              <div className="text-[15px] font-semibold text-[#222222] underline underline-offset-2">
                ${reserveBar.price ?? 272}
              </div>
              <div className="text-[13px] text-[#222222]">
                for {reserveBar.nights ?? 2} nights
              </div>
              <div className="text-[12px] text-[#717171]">
                ★ {(reserveBar.rating ?? 4.94).toFixed(2)} ·{' '}
                {reserveBar.reviewCount ?? 78} reviews
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (reserveBar.onReserveClick) {
                  reserveBar.onReserveClick()
                  return
                }
                document
                  .getElementById('room-reserve-card')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#E00B41] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#c80a3a] sm:px-7 sm:py-3 sm:text-[15px]"
            >
              Reserve
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
