import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ListingItem, ListingSection } from '#/data/listings/types'
import { Skeleton } from '@/components/ui/skeleton'
import ListingCard, { ListingCardSkeleton } from './ListingCard'

interface ListingCarouselSectionProps {
  section?: ListingSection
  likedIds?: Record<string, boolean>
  onToggleLike?: (id: string) => void
  onSelectItem?: (item: ListingItem) => void
  isLoading?: boolean
}

function useCardsPerView() {
  const getCount = () => {
    if (typeof window === 'undefined') return 6
    if (window.innerWidth >= 1280) return 6
    if (window.innerWidth >= 1024) return 4
    if (window.innerWidth >= 640) return 3
    return 1
  }

  const [count, setCount] = useState(getCount)

  useEffect(() => {
    const onResize = () => setCount(getCount())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return count
}

export function ListingCarouselSectionSkeleton({ count }: { count?: number }) {
  const perView = useCardsPerView()
  const cardCount = count ?? perView

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-44 rounded-full bg-gray-200/80" />
          <Skeleton className="h-3 w-28 rounded-full bg-gray-200/80" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-8 rounded-full bg-gray-200/80" />
          <Skeleton className="h-8 w-8 rounded-full bg-gray-200/80" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {Array.from({ length: cardCount }).map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    </section>
  )
}

export default function ListingCarouselSection({
  section,
  likedIds = {},
  onToggleLike,
  onSelectItem,
  isLoading = false,
}: ListingCarouselSectionProps) {
  const perView = useCardsPerView()
  const [page, setPage] = useState(0)

  const items = section?.items ?? []
  const totalPages = Math.max(1, Math.ceil(items.length / perView))

  useEffect(() => {
    setPage((prev) => Math.min(prev, totalPages - 1))
  }, [totalPages])

  const visibleItems = useMemo(() => {
    const start = page * perView
    return items.slice(start, start + perView)
  }, [items, page, perView])

  if (isLoading || !section) {
    return <ListingCarouselSectionSkeleton count={perView} />
  }

  const canPrev = page > 0
  const canNext = page < totalPages - 1

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <button
            type="button"
            className="group inline-flex cursor-pointer items-center gap-2 text-left text-[20px] font-semibold tracking-tight text-gray-900"
          >
            <span>{section.title}</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-900 transition-transform group-hover:translate-x-0.5">
              <ChevronRight size={15} strokeWidth={2.2} />
            </span>
          </button>
          {section.subtitle && (
            <p className="mt-0.5 text-sm text-gray-500">{section.subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Previous ${section.title}`}
            disabled={!canPrev}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition hover:border-gray-900 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label={`Next ${section.title}`}
            disabled={!canNext}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition hover:border-gray-900 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {visibleItems.map((item) => (
          <ListingCard
            key={item.id}
            item={item}
            liked={Boolean(likedIds[item.id])}
            onToggleLike={onToggleLike ?? (() => {})}
            onSelect={onSelectItem}
          />
        ))}
      </div>
    </section>
  )
}
