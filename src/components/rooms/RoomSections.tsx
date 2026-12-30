import { useEffect, useRef, useState } from 'react'
import type { FormEvent, Ref } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Building2,
  Briefcase,
  Waves,
  Car,
  PackageCheck,
  Mountain,
  Microwave,
  WashingMachine,
  Wind,
  UtensilsCrossed,
  Wifi,
  Sparkles,
  CheckCircle2,
  KeyRound,
  MessageSquare,
  Map,
  Tag,
  Search,
  Maximize2,
  Plus,
  Minus,
  Award,
  ShieldCheck,
  Keyboard,
  X,
} from 'lucide-react'
import ReviewsModal from './ReviewsModal'
import type { ModalReviewItem } from './ReviewsModal'
import RoomMap from './RoomMap'

interface RoomSectionsProps {
  locationLabel: string
  hostName: string
  rating: number
  reviewCount?: number
  images: string[]
  checkIn: string
  checkOut: string
  onSelectDates: (checkIn: string, checkOut: string) => void
  calendarRef?: Ref<HTMLElement>
}

const LEFT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-left-laurel-32-3x.d074c7557225d2a0f3f1289a3dde7a7d.png?im_w=160'

const RIGHT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-right-laurel-32-3x.f972b95c999d29e144d9ef970585906d.png?im_w=160'

const HOST_AVATAR_URL =
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240&auto=format&fit=crop&q=80'

const COHOSTS = [
  {
    name: 'Pui',
    avatar:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=160&auto=format&fit=crop&q=80',
  },
  {
    name: 'Sclass',
    avatar:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=160&auto=format&fit=crop&q=80',
  },
]

const THINGS_TO_KNOW = [
  {
    key: 'checkin' as const,
    iconUrl:
      'https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/90baef02-bdb5-41d8-a40e-9278553cf662.png?im_w=120',
    title: 'Check in after 3:00 PM',
    description: 'Self check-in with keypad',
  },
  {
    key: 'rules' as const,
    iconUrl:
      'https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/4a7ad12f-1fd6-45db-bea6-0a3bcf52a77d.png?im_w=120',
    title: 'House rules',
    description: 'Review these details for a smooth stay.',
  },
  {
    key: 'safety' as const,
    iconUrl:
      'https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/ced57f3f-102a-466e-afb6-65a639f75027.png?im_w=120',
    title: 'Safety & property',
    description:
      'Exterior security cameras on property, carbon monoxide alarm, smoke alarm',
  },
  {
    key: 'cancellation' as const,
    iconUrl:
      'https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/3c69975a-4679-4b13-8a03-ab4921f5658f.png?im_w=120',
    title:
      'Free cancellation before December 31. Cancel before check-in on January 1 for a partial refund.',
    description: "Review this host's full policy for details.",
  },
]

const BEDROOMS = [
  { name: 'Bedroom 1', bed: '1 queen bed' },
  { name: 'Bedroom 2', bed: '1 small double bed' },
  { name: 'Bedroom 3', bed: '1 king bed' },
]

const AMENITIES = [
  { label: 'Elevator', icon: Building2 },
  { label: 'Beach access – Beachfront', icon: Waves },
  { label: 'EV charger', icon: Car },
  { label: 'Luggage dropoff allowed', icon: PackageCheck },
  { label: 'Sea view', icon: Mountain },
  { label: 'Microwave', icon: Microwave },
  { label: 'Free washer – In unit', icon: WashingMachine },
  { label: 'Free dryer – In unit', icon: Wind },
  { label: 'Kitchen', icon: UtensilsCrossed },
  { label: 'Wifi', icon: Wifi },
]

const GUEST_MENTIONS = [
  { label: 'Nearby', count: 23, icon: '📍' },
  { label: 'Location', count: 28, icon: '📌' },
  { label: 'Hospitality', count: 40, icon: '🎁' },
  { label: 'Walkability', count: 15, icon: '👟' },
  { label: 'Cleanliness', count: 23, icon: '🧴' },
  { label: 'Bathroom', count: 19, icon: '🛁' },
  { label: 'Indoor spaces', count: 19, icon: '🛋️' },
  { label: 'Laundry', count: 5, icon: '🧺' },
  { label: 'Comfort', count: 11, icon: '🛋️' },
  { label: 'Value', count: 10, icon: '🧳' },
]

const CATEGORY_RATINGS = [
  { label: 'Cleanliness', score: '4.8', Icon: Sparkles },
  { label: 'Accuracy', score: '4.9', Icon: CheckCircle2 },
  { label: 'Check-in', score: '4.9', Icon: KeyRound },
  { label: 'Communication', score: '5.0', Icon: MessageSquare },
  { label: 'Location', score: '4.9', Icon: Map },
  { label: 'Value', score: '5.0', Icon: Tag },
]

const REVIEWS: ModalReviewItem[] = [
  {
    author: 'Nathamon Wiratchakul',
    tenure: '5 years on Airbnb',
    date: '1 week ago',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=47',
    mentions: ['Hospitality', 'Cleanliness', 'Comfort'],
    text: 'We had a wonderful stay! Everything went smoothly, and the host was very helpful and responsive. Overall, a great experience. Highly recommended, and we would definitely love to stay here again!',
  },
  {
    author: 'Anj',
    tenure: '11 years on Airbnb',
    date: 'November 2026',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=32',
    mentions: ['Location', 'Nearby', 'Cleanliness', 'Value'],
    text: 'Fantastic stay in Chiang Mai! The accommodation was spotless, well-maintained, and located in a great spot close to local sights and food. Smooth check-in and very accommodating staff/host. Would definitely book again.',
  },
  {
    author: 'Ishaq',
    tenure: 'Washington, District of Columbia',
    date: '3 weeks ago · Group trip',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=12',
    mentions: ['Walkability', 'Bathroom', 'Indoor spaces', 'Laundry'],
    text: 'Great place, especially for larger groups. Plenty of beds and bathrooms for everyone. Located close to markets, restaurants and tour operators. The hosts were very responsive.',
  },
  {
    author: 'Kath',
    tenure: '8 years on Airbnb',
    date: 'November 2026',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=45',
    mentions: ['Indoor spaces', 'Cleanliness', 'Hospitality', 'Comfort'],
    text: "Everyone was surprised how huge and clean the space is. Lily is so accommodating with our request and needs. Will definitely stay here again if ever we'll visit Chiang Mai again.",
  },
  {
    author: '建民',
    tenure: '8 years on Airbnb',
    date: 'November 2026',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=59',
    mentions: ['Location', 'Cleanliness', 'Value'],
    text: 'Ten of us stayed. The accommodation was clean and well-equipped. It was worth it. This was my first time booking a homestay in Thailand. The Host was friendly, professional and welcoming.',
    originalText:
      '十个人住得很舒服，房间干净设施齐全，性价比很高，下次还会再来。',
  },
  {
    author: 'Jancy',
    tenure: '12 years on Airbnb',
    date: 'November 2026',
    rating: 5,
    avatar: 'https://i.pravatar.cc/120?img=24',
    mentions: ['Bathroom', 'Indoor spaces', 'Value'],
    text: "Lily's place was perfect for my group of 10. We were all comfortable and didn't have to fight for toilets or bathrooms. Towels were provided and each bathroom has a bottle of shampoo and shower gel.",
  },
  {
    author: 'Carlee',
    tenure: '7 years on Airbnb',
    date: 'July 2026 · Group trip',
    rating: 5,
    mentions: ['Comfort', 'Hospitality'],
    text: 'This listing is exactly as photos show it to be! We had a great time in the space.',
  },
]

function buildMonthGrid(year: number, monthIndex: number) {
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cells: Array<number | null> = Array.from(
    { length: firstDay },
    () => null,
  )
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d)
  }
  const label = new Date(year, monthIndex, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`
  return { label, monthKey, days: cells }
}

function formatReadableDate(iso: string) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function RoomTopSections({
  locationLabel,
  images,
  checkIn,
  checkOut,
  onSelectDates,
  calendarRef,
}: RoomSectionsProps) {
  const [showOriginal, setShowOriginal] = useState(false)
  const [showMoreDesc, setShowMoreDesc] = useState(false)
  const [sleepPage, setSleepPage] = useState(0)
  const [monthOffset, setMonthOffset] = useState(0)
  const [showAllAmenities, setShowAllAmenities] = useState(false)

  const safeImages = images.length > 0 ? images : ['']
  const totalSleepPages = Math.max(1, Math.ceil(BEDROOMS.length / 2))
  const visibleBedrooms = BEDROOMS.slice(sleepPage * 2, sleepPage * 2 + 2)

  const leftCal = buildMonthGrid(2027, 2 + monthOffset)
  const rightCal = buildMonthGrid(2027, 3 + monthOffset)

  const handleDayClick = (iso: string) => {
    if (!checkIn || (checkIn && checkOut) || iso <= checkIn) {
      onSelectDates(iso, '')
      return
    }
    onSelectDates(checkIn, iso)
  }

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0

  return (
    <div className="space-y-10">
      <section className="space-y-4 border-b border-gray-200 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gray-100 px-4 py-3.5 text-[14px] text-[#222222]">
          <span>
            {showOriginal
              ? '원문 설명이 표시되고 있습니다.'
              : 'Some info has been automatically translated.'}
          </span>
          <button
            type="button"
            onClick={() => setShowOriginal((prev) => !prev)}
            className="cursor-pointer font-semibold underline underline-offset-2"
          >
            {showOriginal ? 'Translate to English' : 'Show original'}
          </button>
        </div>

        <div className="space-y-4 text-[15px] leading-relaxed text-[#222222]">
          <p>
            Ocean view with the best beauty in Korea !!! You can enjoy sunrise
            and sunset at the same time, and the clear air of your heart, the
            sound of the waves crashing on the rocks, the sea shining in the
            moonlight, the floating boats at night.
          </p>
          <p>
            Also, You can enjoy spa in the bathtub reminiscent of a pool villa,
            and the interior space made of hotel-grade materials.
          </p>
          <p className="font-semibold">The space...</p>
          {showMoreDesc && (
            <p className="text-[#717171]">
              Designed for couples, families, and remote workers with fast
              Wi-Fi, blackout curtains, and direct walking access to cafes and
              coastal trails.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowMoreDesc((prev) => !prev)}
          className="cursor-pointer rounded-xl bg-gray-100 px-5 py-3 text-[15px] font-semibold text-[#222222] transition hover:bg-gray-200"
        >
          {showMoreDesc ? 'Show less' : 'Show more'}
        </button>
      </section>

      <section className="space-y-5 border-b border-gray-200 pb-9">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[22px] font-semibold text-[#222222]">
            Where you&apos;ll sleep
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-[14px] text-[#717171]">
              {sleepPage + 1} / {totalSleepPages}
            </span>
            <button
              type="button"
              aria-label="Previous bedrooms"
              disabled={sleepPage === 0}
              onClick={() => setSleepPage((p) => Math.max(0, p - 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-[#222222] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next bedrooms"
              disabled={sleepPage >= totalSleepPages - 1}
              onClick={() =>
                setSleepPage((p) => Math.min(totalSleepPages - 1, p + 1))
              }
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-[#222222] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleBedrooms.map((room, i) => (
            <div key={room.name} className="space-y-2.5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={safeImages[(sleepPage * 2 + i) % safeImages.length]}
                  alt={room.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-[16px] font-semibold text-[#222222]">
                  {room.name}
                </h3>
                <p className="text-[14px] text-[#717171]">{room.bed}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="room-amenities"
        className="scroll-mt-24 space-y-5 border-b border-gray-200 pb-9"
      >
        <h2 className="text-[22px] font-semibold text-[#222222]">
          What this place offers
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {AMENITIES.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 text-[#222222]">
              <Icon size={22} strokeWidth={1.7} />
              <span className="text-[16px]">{label}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAllAmenities(true)}
          className="cursor-pointer rounded-xl border border-[#222222] bg-white px-6 py-3 text-[15px] font-semibold text-[#222222] transition hover:bg-gray-50"
        >
          Show all 52 amenities
        </button>
      </section>

      <section
        ref={calendarRef}
        id="room-calendar"
        className="scroll-mt-24 space-y-5"
      >
        <div>
          <h2 className="text-[22px] font-semibold text-[#222222]">
            {nights > 0
              ? `${nights} nights in ${locationLabel.split(',')[0]}`
              : `Select dates in ${locationLabel.split(',')[0]}`}
          </h2>
          <p className="mt-1 text-[14px] text-[#717171]">
            {checkIn && checkOut
              ? `${formatReadableDate(checkIn)} - ${formatReadableDate(checkOut)}`
              : 'Add your travel dates for exact pricing'}
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setMonthOffset((m) => m - 1)}
            className="absolute left-0 top-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] hover:bg-gray-100"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setMonthOffset((m) => m + 1)}
            className="absolute right-0 top-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] hover:bg-gray-100"
          >
            <ChevronRight size={16} />
          </button>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {[leftCal, rightCal].map((cal) => (
              <div key={cal.monthKey} className="space-y-3">
                <div className="text-center text-[16px] font-semibold text-[#222222]">
                  {cal.label}
                </div>
                <div className="grid grid-cols-7 gap-y-1 text-center text-[12px] font-medium text-[#717171]">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
                    <div key={idx} className="py-1">
                      {d}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-y-1 text-center text-[14px]">
                  {cal.days.map((day, idx) => {
                    if (!day) return <div key={idx} className="h-10" />
                    const iso = `${cal.monthKey}-${String(day).padStart(2, '0')}`
                    const isStart = iso === checkIn
                    const isEnd = iso === checkOut
                    const isSelected = isStart || isEnd
                    const inRange =
                      Boolean(checkIn && checkOut) &&
                      iso > checkIn &&
                      iso < checkOut

                    return (
                      <div
                        key={iso}
                        className={`flex h-10 items-center justify-center ${
                          inRange ? 'bg-[#F7F7F7]' : ''
                        } ${isStart && checkOut ? 'rounded-l-full bg-[#F7F7F7]' : ''} ${
                          isEnd && checkIn ? 'rounded-r-full bg-[#F7F7F7]' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleDayClick(iso)}
                          className={`mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition ${
                            isSelected
                              ? 'bg-[#222222] font-semibold text-white'
                              : 'font-medium text-[#222222] hover:border hover:border-[#222222]'
                          }`}
                        >
                          {day}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            aria-label="Keyboard shortcuts"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#222222] hover:bg-gray-100"
          >
            <Keyboard size={18} />
          </button>

          <button
            type="button"
            onClick={() => onSelectDates('', '')}
            className="cursor-pointer text-[14px] font-semibold text-[#222222] underline"
          >
            Clear dates
          </button>
        </div>
      </section>

      {showAllAmenities && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[82vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-[18px] font-semibold text-[#222222]">
                What this place offers
              </h3>
              <button
                type="button"
                onClick={() => setShowAllAmenities(false)}
                className="cursor-pointer rounded-full p-1.5 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {AMENITIES.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 text-[14px]"
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function RoomBottomSections({
  locationLabel,
  hostName,
  rating,
  reviewCount = 78,
  images,
}: RoomSectionsProps) {
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [openHowReviewsOnModal, setOpenHowReviewsOnModal] = useState(false)
  const [howReviewsOpen, setHowReviewsOpen] = useState(false)
  const [selectedPolicyKey, setSelectedPolicyKey] = useState<
    'checkin' | 'rules' | 'safety' | 'cancellation' | null
  >(null)
  const [selectedMention, setSelectedMention] = useState<string | null>(null)
  const [expandedReviews, setExpandedReviews] = useState<
    Record<string, boolean>
  >({})
  const [mapQuery, setMapQuery] = useState('')
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    12.9236, 100.8825,
  ])
  const [mapZoom, setMapZoom] = useState(1)
  const [hostMessaged, setHostMessaged] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const mentionsRef = useRef<HTMLDivElement | null>(null)

  const safeImages = images.length > 0 ? images : ['']

  const syncMentionScroll = () => {
    const el = mentionsRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    syncMentionScroll()
    window.addEventListener('resize', syncMentionScroll)
    return () => window.removeEventListener('resize', syncMentionScroll)
  }, [])

  useEffect(() => {
    if (!howReviewsOpen && !selectedPolicyKey) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHowReviewsOpen(false)
        setSelectedPolicyKey(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [howReviewsOpen, selectedPolicyKey])

  const handleMapSearch = async (e: FormEvent) => {
    e.preventDefault()
    const q = mapQuery.trim()
    if (!q) return
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`,
      )
      const data = (await res.json()) as Array<{ lat: string; lon: string }>
      if (data[0]) {
        setMapCenter([Number(data[0].lat), Number(data[0].lon)])
        setMapZoom(1.15)
      }
    } catch {
      // Ignore transient geocoding errors
    }
  }

  const toggleReviewExpand = (author: string) => {
    setExpandedReviews((prev) => ({ ...prev, [author]: !prev[author] }))
  }

  const previewReviews = REVIEWS.slice(0, 4)
  const visibleReviews = selectedMention
    ? previewReviews.filter((r) => r.mentions.includes(selectedMention))
    : previewReviews

  return (
    <div className="space-y-12">
      <section
        id="room-reviews"
        className="scroll-mt-24 space-y-10 border-b border-gray-200 pb-12"
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative flex items-center justify-center">
            <img
              src={LEFT_LAUREL_URL}
              alt=""
              aria-hidden="true"
              className="mr-1 h-[108px] w-[54px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] sm:mr-2 sm:h-[124px] sm:w-[62px]"
            />
            <div className="text-[76px] font-bold leading-none tracking-[-0.03em] text-[#222222] sm:text-[96px]">
              {rating.toFixed(2)}
            </div>
            <img
              src={RIGHT_LAUREL_URL}
              alt=""
              aria-hidden="true"
              className="ml-1 h-[108px] w-[54px] object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.08)] sm:ml-2 sm:h-[124px] sm:w-[62px]"
            />
          </div>

          <h2 className="mt-3 text-[24px] font-semibold leading-tight text-[#222222]">
            Guest favorite
          </h2>
          <p className="mt-1.5 max-w-[440px] text-[16px] leading-[1.35] text-[#717171]">
            This home is in the{' '}
            <span className="font-semibold text-[#222222]">top 10%</span> of
            eligible listings based on ratings, reviews, and reliability
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-7 lg:gap-0 lg:divide-x lg:divide-[#DDDDDD]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:pr-5">
            <div className="text-[13px] font-semibold text-[#222222]">
              Overall rating
            </div>
            <div className="mt-2 space-y-1.5">
              {[5, 4, 3, 2, 1].map((star, idx) => (
                <div key={star} className="flex items-center gap-2 text-[12px]">
                  <span className="w-3 text-[#222222]">{star}</span>
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#EBEBEB]">
                    <div
                      className="h-full rounded-full bg-[#222222]"
                      style={{ width: `${[92, 6, 1, 0, 1][idx]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {CATEGORY_RATINGS.map(({ label, score, Icon }) => (
            <div key={label} className="flex flex-col justify-between lg:px-5">
              <div>
                <div className="text-[13px] font-semibold text-[#222222]">
                  {label}
                </div>
                <div className="mt-1 text-[14px] font-semibold text-[#222222]">
                  {score}
                </div>
              </div>
              <Icon
                size={22}
                strokeWidth={1.6}
                className="mt-5 text-[#222222]"
              />
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-[16px] font-semibold text-[#222222]">
            Guests mention
          </h3>

          <div className="relative flex items-center">
            {canScrollLeft && (
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-20 items-center justify-start bg-gradient-to-r from-white via-white/90 to-transparent">
                <button
                  type="button"
                  aria-label="Scroll guests mention left"
                  onClick={() =>
                    mentionsRef.current?.scrollBy({
                      left: -260,
                      behavior: 'smooth',
                    })
                  }
                  className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-sm transition hover:border-[#222222]"
                >
                  <ChevronLeft size={16} />
                </button>
              </div>
            )}

            <div
              ref={mentionsRef}
              onScroll={syncMentionScroll}
              className="flex items-center gap-3 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {GUEST_MENTIONS.map((m) => {
                const active = selectedMention === m.label
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setSelectedMention(active ? null : m.label)}
                    className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-[14px] transition ${
                      active
                        ? 'bg-[#222222] font-medium text-white shadow-sm'
                        : 'bg-white text-[#222222] shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)]'
                    }`}
                  >
                    <span aria-hidden="true" className="text-[16px]">
                      {m.icon}
                    </span>
                    <span className="font-medium">{m.label}</span>
                    <span
                      className={active ? 'text-white/80' : 'text-[#717171]'}
                    >
                      {m.count}
                    </span>
                  </button>
                )
              })}
            </div>

            {canScrollRight && (
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-20 items-center justify-end bg-gradient-to-l from-white via-white/90 to-transparent">
                <button
                  type="button"
                  aria-label="Scroll guests mention right"
                  onClick={() =>
                    mentionsRef.current?.scrollBy({
                      left: 260,
                      behavior: 'smooth',
                    })
                  }
                  className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-sm transition hover:border-[#222222]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-16 gap-y-9 md:grid-cols-2">
          {visibleReviews.map((rev) => {
            const isExpanded = Boolean(expandedReviews[rev.author])
            const isLong = rev.text.length > 165
            const displayText =
              !isLong || isExpanded
                ? rev.text
                : `${rev.text.slice(0, 165).trim()}...`

            return (
              <article key={rev.author} className="space-y-2.5">
                <div className="flex items-center gap-3.5">
                  {rev.avatar ? (
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      onError={(e) => {
                        e.currentTarget.src = safeImages[0]
                      }}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF2EC] text-[16px] font-semibold text-[#222222]">
                      {rev.author.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#222222]">
                      {rev.author}
                    </h4>
                    <p className="text-[14px] text-[#717171]">{rev.tenure}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[13px] text-[#717171]">
                  <span className="tracking-tight text-[#222222]">★★★★★</span>
                  <span>·</span>
                  <span>{rev.date}</span>
                </div>

                <p className="text-[15px] leading-[1.55] text-[#222222]">
                  {displayText}
                </p>

                {isLong && (
                  <button
                    type="button"
                    onClick={() => toggleReviewExpand(rev.author)}
                    className="cursor-pointer text-[15px] font-semibold text-[#222222] underline underline-offset-4"
                  >
                    {isExpanded ? 'Show less' : 'Show more'}
                  </button>
                )}
              </article>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setOpenHowReviewsOnModal(false)
              setShowAllReviews(true)
            }}
            className="cursor-pointer rounded-xl bg-[#F7F7F7] px-6 py-3.5 text-[15px] font-semibold text-[#222222] transition hover:bg-[#EBEBEB]"
          >
            Show all {reviewCount} reviews
          </button>

          <button
            type="button"
            onClick={() => setHowReviewsOpen(true)}
            className="cursor-pointer text-[14px] text-[#222222] underline underline-offset-4 hover:text-black"
          >
            How reviews work
          </button>
        </div>
      </section>

      <section
        id="room-location"
        className="scroll-mt-24 space-y-4 border-b border-gray-200 pb-10"
      >
        <div>
          <h2 className="text-[22px] font-semibold text-[#222222]">
            Where you&apos;ll be
          </h2>
          <p className="mt-2 text-[16px] font-semibold text-[#222222]">
            {locationLabel}
          </p>
          <p className="mt-1 text-[15px] text-[#717171]">
            Coastal cliffs, harbor markets, and oceanfront walks are all within
            a short drive.
          </p>
        </div>

        <div className="relative z-0 h-[360px] w-full overflow-hidden rounded-3xl border border-gray-200 bg-[#e8f0ea] sm:h-[430px]">
          <RoomMap center={mapCenter} zoom={mapZoom} />

          <form
            onSubmit={handleMapSearch}
            className="absolute left-4 top-4 z-10 flex w-[230px] items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-md sm:w-[290px]"
          >
            <Search size={17} className="text-[#222222]" />
            <input
              type="text"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder={`Search around ${locationLabel.split(',')[0]}`}
              className="w-full bg-transparent text-[14px] text-[#222222] placeholder:text-[#717171] focus:outline-none"
            />
          </form>

          <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
            <button
              type="button"
              aria-label="Expand map"
              onClick={() => setMapZoom((z) => (z > 1 ? 1 : 1.15))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-[#222222] shadow"
            >
              <Maximize2 size={17} />
            </button>
            <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow">
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setMapZoom((z) => Math.min(1.4, z + 0.1))}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border-b border-gray-200 text-[#222222]"
              >
                <Plus size={17} />
              </button>
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setMapZoom((z) => Math.max(0.95, z - 0.1))}
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#222222]"
              >
                <Minus size={17} />
              </button>
            </div>
          </div>
        </div>

        <p className="text-[15px] text-[#222222]">
          Exact location will be provided after booking.
        </p>
      </section>

      <section
        id="room-host"
        className="scroll-mt-24 space-y-6 border-b border-gray-200 pb-10"
      >
        <h2 className="text-[22px] font-semibold text-[#222222]">
          Meet your host
        </h2>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col space-y-5 lg:col-span-6">
            <div className="flex w-full max-w-[440px] flex-col items-center gap-3.5 rounded-2xl bg-white p-3.5 shadow-[0_6px_24px_rgba(0,0,0,0.08)] ring-1 ring-black/5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:rounded-3xl sm:p-7">
              <div className="flex flex-col items-center text-center sm:flex-1">
                <div className="relative">
                  <img
                    src={HOST_AVATAR_URL}
                    alt={hostName}
                    className="h-16 w-16 rounded-full object-cover sm:h-24 sm:w-24"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-[#E01E5A] text-white ring-2 ring-white sm:h-7 sm:w-7"
                  >
                    <ShieldCheck size={12} strokeWidth={2.2} />
                  </span>
                </div>
                <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-[#222222] sm:mt-3 sm:text-[26px]">
                  {hostName}
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-[#222222] sm:text-[13px]">
                  <Award size={13} strokeWidth={2} />
                  Superhost
                </p>
              </div>

              <div className="grid w-full grid-cols-3 divide-x divide-gray-200 border-t border-gray-100 pt-2.5 text-center sm:flex sm:w-24 sm:flex-col sm:divide-x-0 sm:divide-y sm:border-t-0 sm:pt-0 sm:text-left">
                <div className="px-2 sm:px-0 sm:pb-2.5">
                  <div className="text-[14px] font-bold leading-tight text-[#222222] sm:text-[18px]">
                    {reviewCount}
                  </div>
                  <div className="text-[9px] font-semibold text-[#717171] sm:text-[10px]">
                    Reviews
                  </div>
                </div>
                <div className="px-2 sm:px-0 sm:py-2.5">
                  <div className="text-[14px] font-bold leading-tight text-[#222222] sm:text-[18px]">
                    {rating.toFixed(2)}★
                  </div>
                  <div className="text-[9px] font-semibold text-[#717171] sm:text-[10px]">
                    Rating
                  </div>
                </div>
                <div className="px-2 sm:px-0 sm:pt-2.5">
                  <div className="text-[14px] font-bold leading-tight text-[#222222] sm:text-[18px]">
                    7
                  </div>
                  <div className="text-[9px] font-semibold text-[#717171] sm:text-[10px]">
                    Years hosting
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-[14px] text-[#222222] sm:text-[15px]">
              <div className="flex items-center gap-3">
                <Briefcase
                  size={17}
                  strokeWidth={1.6}
                  className="shrink-0 text-[#222222]"
                />
                <span>My work: business owner</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare
                  size={17}
                  strokeWidth={1.6}
                  className="shrink-0 text-[#222222]"
                />
                <span>Speaks English and Thai</span>
              </div>
            </div>

            <p className="max-w-[440px] text-[14px] leading-[1.6] text-[#222222] sm:text-[15px]">
              Hello, I&apos;m {hostName}. I love hosting travelers and helping
              them plan memorable trips and local experiences.
            </p>
          </div>

          <div className="flex flex-col space-y-6 lg:col-span-6 lg:pt-1">
            <div className="space-y-2">
              <h3 className="text-[17px] font-semibold text-[#222222] sm:text-[18px]">
                {hostName} is a Superhost
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#222222] sm:text-[15px]">
                Superhosts are experienced, highly rated hosts who are committed
                to providing great stays for guests.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[16px] font-semibold text-[#222222]">
                Co-hosts
              </h4>
              <div className="flex flex-wrap items-center gap-5">
                {COHOSTS.map((cohost) => (
                  <div key={cohost.name} className="flex items-center gap-3">
                    <img
                      src={cohost.avatar}
                      alt={cohost.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <span className="text-[14px] text-[#222222] sm:text-[15px]">
                      {cohost.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-[16px] font-semibold text-[#222222]">
                Host details
              </h4>
              <p className="text-[14px] text-[#222222] sm:text-[15px]">
                Response rate: 100%
              </p>
              <p className="text-[14px] text-[#222222] sm:text-[15px]">
                Responds within an hour
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setHostMessaged(true)}
                className="w-full cursor-pointer rounded-xl bg-[#F2F2F2] px-6 py-3.5 text-[15px] font-semibold text-[#222222] transition hover:bg-[#E6E6E6] sm:w-auto"
              >
                {hostMessaged ? 'Message sent to host' : 'Message host'}
              </button>
            </div>

            <p className="flex items-start gap-2.5 border-t border-gray-200 pt-5 text-[12px] leading-relaxed text-[#717171]">
              <ShieldCheck
                size={16}
                strokeWidth={1.7}
                className="mt-0.5 shrink-0 text-[#E01E5A]"
              />
              <span>
                To protect your payment, always use Airbnb to send money and
                communicate with hosts.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6 pb-4">
        <h2 className="text-[22px] font-semibold text-[#222222]">
          Things to know
        </h2>

        <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {THINGS_TO_KNOW.map(({ key, iconUrl, title, description }) => (
            <div key={key} className="space-y-2.5">
              <img
                src={iconUrl}
                alt=""
                aria-hidden="true"
                className="h-8 w-8 object-contain"
              />
              <h3 className="text-[16px] font-semibold leading-snug text-[#222222]">
                {title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#717171]">
                {description}
              </p>
              <button
                type="button"
                onClick={() => setSelectedPolicyKey(key)}
                className="cursor-pointer text-[14px] font-semibold text-[#222222] underline underline-offset-4 hover:text-black"
              >
                Show more
              </button>
            </div>
          ))}
        </div>
      </section>

      <ReviewsModal
        open={showAllReviews}
        onClose={() => {
          setShowAllReviews(false)
          setOpenHowReviewsOnModal(false)
        }}
        rating={rating}
        reviewCount={reviewCount}
        reviews={REVIEWS}
        initialMention={selectedMention}
        initialShowHowReviewsWork={openHowReviewsOnModal}
        fallbackImage={safeImages[0]}
      />

      {howReviewsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setHowReviewsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="How reviews work"
        >
          <div
            className="relative w-full max-w-[460px] rounded-[28px] bg-white px-7 pt-6 pb-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close How reviews work"
              onClick={() => setHowReviewsOpen(false)}
              className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] transition hover:bg-[#F7F7F7]"
            >
              <X size={17} />
            </button>

            <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#222222]">
              How reviews work
            </h3>

            <div className="mt-4 space-y-4 text-[14px] leading-[1.65] text-[#222222]">
              <p>
                Reviews from past guests help our community learn more about
                each home. By default, reviews are sorted by relevancy.
                Relevancy is based on recency, length, and information that you
                provide to us, such as your booking search, your country, and
                your language preferences.
              </p>

              <p>
                Only the guest who booked the reservation can leave a review,
                and Airbnb only moderates reviews flagged for not following our
                policies.
              </p>

              <p>
                To be eligible for a percentile ranking or guest favorite label,
                listings need at least 5 reviews in the last 4 years. Criteria
                is subject to change.
              </p>

              <p className="pt-0.5">
                <a
                  href="https://www.airbnb.com/help/article/13"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#222222] underline underline-offset-4"
                >
                  Learn more in our Help Center
                </a>
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedPolicyKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setSelectedPolicyKey(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-[460px] rounded-[28px] bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close details"
              onClick={() => setSelectedPolicyKey(null)}
              className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] hover:bg-[#F7F7F7]"
            >
              <X size={17} />
            </button>

            <h3 className="text-[22px] font-semibold text-[#222222]">
              {selectedPolicyKey === 'checkin' && 'Check-in & checkout'}
              {selectedPolicyKey === 'rules' && 'House rules'}
              {selectedPolicyKey === 'safety' && 'Safety & property'}
              {selectedPolicyKey === 'cancellation' && 'Cancellation policy'}
            </h3>

            <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#717171]">
              {selectedPolicyKey === 'checkin' && (
                <>
                  <p>Check-in after 3:00 PM</p>
                  <p>Checkout before 11:00 AM</p>
                  <p>Self check-in with keypad</p>
                </>
              )}
              {selectedPolicyKey === 'rules' && (
                <>
                  <p>No smoking inside the property.</p>
                  <p>Quiet hours after 10:00 PM.</p>
                </>
              )}
              {selectedPolicyKey === 'safety' && (
                <>
                  <p>Exterior security cameras on property.</p>
                  <p>Carbon monoxide alarm and smoke alarm installed.</p>
                </>
              )}
              {selectedPolicyKey === 'cancellation' && (
                <>
                  <p>Free cancellation before December 31.</p>
                  <p>
                    Cancel before check-in on January 1 for a partial refund.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
