import { Link } from '@tanstack/react-router'
import { Heart, Star } from 'lucide-react'
import type { ListingItem } from '#/data/listings/types'
import { Skeleton } from '@/components/ui/skeleton'

interface ListingCardProps {
  item?: ListingItem
  liked?: boolean
  onToggleLike?: (id: string) => void
  onSelect?: (item: ListingItem) => void
  isLoading?: boolean
}

function formatRating(rating: number) {
  return Number.isInteger(rating) ? rating.toFixed(1) : rating.toFixed(2)
}

export function ListingCardSkeleton() {
  return (
    <article className="w-full">
      <Skeleton className="aspect-[4/4.3] w-full rounded-[20px] bg-gray-200/80" />
      <div className="mt-2.5 space-y-1.5">
        <Skeleton className="h-3.5 w-4/5 rounded-full bg-gray-200/80" />
        <Skeleton className="h-3 w-1/2 rounded-full bg-gray-200/80" />
      </div>
    </article>
  )
}

export default function ListingCard({
  item,
  liked = false,
  onToggleLike,
  onSelect,
  isLoading = false,
}: ListingCardProps) {
  if (isLoading || !item) {
    return <ListingCardSkeleton />
  }

  return (
    <article className="w-full">
      <Link
        to="/rooms/$roomId"
        params={{ roomId: item.id }}
        onClick={() => onSelect?.(item)}
        className="group block cursor-pointer focus:outline-none"
      >
        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[20px] bg-gray-100">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            draggable={false}
            className="h-full w-full select-none object-cover"
          />

          {item.isGuestFavorite && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium leading-none text-[#222222] shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
              Guest favorite
            </span>
          )}

          <button
            type="button"
            aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={liked}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onToggleLike?.(item.id)
            }}
            className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95"
          >
            <Heart
              size={22}
              strokeWidth={1.85}
              className={
                liked
                  ? 'fill-[#FF385C] text-[#FF385C] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
                  : 'fill-black/40 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
              }
            />
          </button>
        </div>

        <div className="mt-2.5 space-y-0.5">
          <h3 className="line-clamp-1 text-[14px] font-medium leading-[1.35] text-[#222222]">
            {item.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-1 text-[12px] leading-[1.35] text-[#717171]">
            <span>{item.priceText}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-0.5 text-[#717171]">
              <Star size={11} className="fill-[#222222] text-[#222222]" />
              <span>{formatRating(item.rating)}</span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
