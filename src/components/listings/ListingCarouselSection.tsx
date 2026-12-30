import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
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
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-44 rounded-full bg-gray-200/80" />
        <Skeleton className="h-3 w-28 rounded-full bg-gray-200/80" />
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
  const items = section?.items ?? []

  if (isLoading || !section) {
    return <ListingCarouselSectionSkeleton count={perView} />
  }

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
      </div>

      <div className="flex gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="w-[82%] shrink-0 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-5rem)/6)]"
          >
            <ListingCard
              item={item}
              liked={Boolean(likedIds[item.id])}
              onToggleLike={onToggleLike ?? (() => {})}
              onSelect={onSelectItem}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
