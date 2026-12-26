import { Heart, Star } from 'lucide-react'
import type { ListingItem } from '#/data/listings/types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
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
    <Card className="w-full gap-0 border-0 bg-transparent p-0 shadow-none">
      <CardContent className="p-0">
        <Skeleton className="aspect-square w-full rounded-2xl bg-gray-200/80" />
      </CardContent>

      <CardHeader className="mt-3 space-y-1.5 p-0">
        <Skeleton className="h-2.5 w-4/5 rounded-full bg-gray-200/80" />
        <Skeleton className="h-2.5 w-1/3 rounded-full bg-gray-200/80" />
      </CardHeader>
    </Card>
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
    <Card
      onClick={() => onSelect?.(item)}
      className="w-full cursor-pointer gap-0 border-0 bg-transparent p-0 shadow-none"
    >
      <CardContent className="p-0">
        <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-2xl bg-gray-100">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
          />

          {item.isGuestFavorite && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-gray-900 shadow-sm">
              Guest favorite
            </span>
          )}

          <button
            type="button"
            aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-pressed={liked}
            onClick={(e) => {
              e.stopPropagation()
              onToggleLike?.(item.id)
            }}
            className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95"
          >
            <Heart
              size={22}
              strokeWidth={2}
              className={
                liked
                  ? 'fill-[#FF385C] text-[#FF385C] drop-shadow'
                  : 'fill-black/45 text-white drop-shadow'
              }
            />
          </button>
        </div>
      </CardContent>

      <CardHeader className="mt-2 space-y-0.5 p-0 text-[13px] leading-snug">
        <h3 className="truncate font-semibold text-[#222222]">{item.title}</h3>

        <div className="flex flex-wrap items-center gap-x-1 text-[12px] text-[#717171]">
          <span>{item.priceText}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-0.5">
            <Star size={11} className="fill-[#717171] text-[#717171]" />
            <span>{formatRating(item.rating)}</span>
          </span>
        </div>
      </CardHeader>
    </Card>
  )
}
