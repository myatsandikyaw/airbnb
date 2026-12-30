import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Share,
  Heart,
  Languages,
  ArrowLeft,
  Grid2X2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { LISTING_SECTIONS } from '@/data/listings/selectors'
import RoomSubNav from '#/components/rooms/RoomSubNav'
import type {RoomSectionId} from '#/components/rooms/RoomSubNav';
import ReserveCard from '#/components/rooms/ReserveCard'
import RoomHighlights from '#/components/rooms/RoomHighlights'
import {
  RoomBottomSections,
  RoomTopSections,
} from '#/components/rooms/RoomSections'

function RoomDetailPage() {
  const { roomId } = Route.useParams()
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  const [galleryPassed, setGalleryPassed] = useState(false)
  const [showReserveBar, setShowReserveBar] = useState(false)

  const [checkIn, setCheckIn] = useState('2027-03-12')
  const [checkOut, setCheckOut] = useState('2027-03-14')

  const galleryRef = useRef<HTMLDivElement | null>(null)
  const reserveSectionRef = useRef<HTMLDivElement | null>(null)

  const allItems = LISTING_SECTIONS.flatMap((s) => s.items)
  const room = allItems.find((item) => item.id === roomId) ?? allItems[0]

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const nights = room
    ? Math.max(
        1,
        Math.round(
          (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
            (1000 * 60 * 60 * 24),
        ) || 2,
      )
    : 2

  const pricePerNight = room.pricePerNight ?? 121
  const currentTotal = pricePerNight * nights
  const originalTotal = room.originalPricePerNight
    ? room.originalPricePerNight * nights
    : Math.round(currentTotal * 1.18)

  useEffect(() => {
    const onScroll = () => {
      const galleryRect = galleryRef.current?.getBoundingClientRect()
      const passedGallery = Boolean(galleryRect && galleryRect.bottom <= 80)
      setGalleryPassed(passedGallery)

      document.body.dataset.roomSubnavActive = passedGallery ? 'true' : 'false'
      window.dispatchEvent(
        new CustomEvent('room-gallery-passed', {
          detail: { passed: passedGallery },
        }),
      )
      window.dispatchEvent(new Event('room-subnav-change'))

      const reserveRect = reserveSectionRef.current?.getBoundingClientRect()
      const barVisible = Boolean(reserveRect && reserveRect.bottom < 80)
      setShowReserveBar(barVisible)

      window.dispatchEvent(
        new CustomEvent('room-reserve-bar', {
          detail: {
            visible: barVisible,
            price: currentTotal,
            nights,
            rating: room.rating,
            reviewCount: 139,
          },
        }),
      )

      const ids: RoomSectionId[] = [
        'photos',
        'amenities',
        'reviews',
        'location',
      ]
      let current: RoomSectionId = 'photos'
      for (const id of ids) {
        const el = document.getElementById(`room-${id}`)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 150) {
          current = id
        }
      }

      window.dispatchEvent(
        new CustomEvent('room-active-section', {
          detail: { section: current },
        }),
      )
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      delete document.body.dataset.roomSubnavActive
      window.dispatchEvent(
        new CustomEvent('room-gallery-passed', { detail: { passed: false } }),
      )
      window.dispatchEvent(
        new CustomEvent('room-reserve-bar', { detail: { visible: false } }),
      )
      window.dispatchEvent(new Event('room-subnav-change'))
    }
  }, [roomId, currentTotal, nights, room.rating])

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (!room) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-[18px] font-semibold text-[#222222]">
          Listing not found
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#222222] px-5 py-2.5 text-[14px] font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </main>
    )
  }

  const galleryImages = room.images?.length
    ? room.images
    : [room.image, room.image, room.image, room.image, room.image]
  const hero = galleryImages[0]
  const thumbs = [1, 2, 3, 4].map((idx) => galleryImages[idx] ?? hero)

  const locationLabel =
    room.place === room.region ? room.region : `${room.place}, ${room.region}`

  const openPhoto = (idx: number) => {
    setActivePhotoIndex(idx)
    setLightboxOpen(true)
  }

  const handleSelectDates = (inDate: string, outDate: string) => {
    setCheckIn(inDate)
    setCheckOut(outDate)
  }

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <RoomSubNav />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 md:px-10">
        {/* Title + Share / Save */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-3xl items-start gap-2.5">
            <span className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-gray-300 text-[#222222]">
              <Languages size={14} />
            </span>
            <h1 className="text-[22px] font-semibold leading-[1.25] tracking-tight text-[#222222] sm:text-[24px] md:text-[26px]">
              {room.title}
            </h1>
          </div>

          <div className="flex items-center gap-1 pt-1">
            <button
              type="button"
              onClick={handleShare}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[14px] font-semibold text-[#222222]  hover:bg-gray-100"
            >
              <Share size={15} />
              <span>{copied ? 'Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSaved((prev) => !prev)}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[14px] font-semibold text-[#222222]  hover:bg-gray-100"
            >
              <Heart
                size={15}
                className={saved ? 'fill-[#E00B41] text-[#E00B41]' : ''}
              />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Bento Gallery */}
        <div
          id="room-photos"
          ref={galleryRef}
          className="relative overflow-hidden rounded-2xl"
        >
          <div className="grid grid-cols-1 gap-2 md:h-[390px] md:grid-cols-4 md:grid-rows-2">
            <button
              type="button"
              onClick={() => openPhoto(0)}
              className="group relative h-[260px] w-full cursor-pointer overflow-hidden bg-gray-100 sm:h-[320px] md:col-span-2 md:row-span-2 md:h-full"
            >
              <img
                src={hero}
                alt={`${room.title} main photo`}
                className="h-full w-full object-cover transition-transform duration-300 "
              />
            </button>

            {thumbs.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => openPhoto(idx + 1)}
                className="group relative hidden h-full w-full cursor-pointer overflow-hidden bg-gray-100 md:block"
              >
                <img
                  src={src}
                  alt={`${room.title} photo ${idx + 2}`}
                  className="h-full w-full object-cover transition-transform duration-300"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openPhoto(0)}
            className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-lg   bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#222222] shadow-sm transition hover:bg-gray-50"
          >
            <Grid2X2 size={15} />
            <span>Show all photos</span>
          </button>
        </div>

        {/* Main Split Layout (Calendar အထိ 2-column + Sticky ReserveCard) */}
        <div className="grid grid-cols-1 items-start gap-10 pt-3 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-[20px] font-semibold text-[#222222] sm:text-[22px]">
                {room.propertyType ?? 'Entire rental unit'} in {locationLabel}
              </h2>
              <p className="mt-1 text-[15px] text-[#717171]">
                {room.guests ?? 4} guests · {room.bedrooms ?? 3} bedrooms ·{' '}
                {room.beds ?? 3} beds · {room.baths ?? 1} bath
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-gray-100 px-2.5 py-1 text-[12px] font-medium text-[#222222]">
                  Pay $0 today
                </span>
                <span className="rounded-md bg-gray-100 px-2.5 py-1 text-[12px] font-medium text-[#222222]">
                  Free cancellation
                </span>
              </div>
            </div>

            <RoomHighlights
              rating={room.rating}
              hostName={room.hostName}
              hostAvatar={hero}
            />

            <RoomTopSections
              locationLabel={locationLabel}
              hostName={room.hostName ?? 'Joy'}
              rating={room.rating}
              images={galleryImages}
              checkIn={checkIn}
              checkOut={checkOut}
              onSelectDates={handleSelectDates}
            />
          </div>

          <div
            id="room-reserve-card"
            ref={reserveSectionRef}
            className="self-start lg:sticky lg:top-24 lg:col-span-5"
          >
            <ReserveCard
              pricePerNight={room.pricePerNight}
              originalPricePerNight={room.originalPricePerNight}
              priceText={room.priceText}
              rating={room.rating}
              rareFindText={room.priceBadgeText}
              checkIn={checkIn}
              checkOut={checkOut}
              onCheckInChange={setCheckIn}
              onCheckOutChange={setCheckOut}
            />
          </div>
        </div>

        {/* Full-width Bottom Sections */}
        <section className="mt-10 border-t border-gray-200 pt-10">
          <RoomBottomSections
            locationLabel={locationLabel}
            hostName={room.hostName ?? 'Joy'}
            rating={room.rating}
            images={galleryImages}
            checkIn={checkIn}
            checkOut={checkOut}
            onSelectDates={handleSelectDates}
          />
        </section>

        {/* Mobile Bottom Reserve Bar */}
        <div
          className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 lg:hidden ${
            galleryPassed || showReserveBar ? 'opacity-100' : 'opacity-95'
          }`}
        >
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[13px] text-[#717171] line-through">
                ${originalTotal}
              </span>
              <span className="text-[16px] font-semibold text-[#222222] underline">
                ${currentTotal}
              </span>
              <span className="text-[12px] text-[#717171]">
                for {nights} nights
              </span>
            </div>
            <div className="text-[12px] text-[#717171]">
              {checkIn} – {checkOut}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              reserveSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
            }
            className="cursor-pointer rounded-full bg-[#E00B41] px-6 py-2.5 text-[14px] font-semibold text-white"
          >
            Reserve
          </button>
        </div>

        {/* Lightbox */}
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white">
            <div className="flex items-center justify-between px-6 py-4">
              <span className="text-[14px] font-medium">
                {activePhotoIndex + 1} / {galleryImages.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close gallery"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-14">
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((prev) =>
                    prev === 0 ? galleryImages.length - 1 : prev - 1,
                  )
                }
                aria-label="Previous photo"
                className="absolute left-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                src={galleryImages[activePhotoIndex]}
                alt={`${room.title} ${activePhotoIndex + 1}`}
                className="max-h-[82vh] max-w-full rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex(
                    (prev) => (prev + 1) % galleryImages.length,
                  )
                }
                aria-label="Next photo"
                className="absolute right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export const Route = createFileRoute('/rooms/$roomId')({
  component: RoomDetailPage,
})
