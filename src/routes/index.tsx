import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { LISTING_SECTIONS } from '@/data/listings/selectors'
import type { ListingItem } from '@/data/listings/types'
import { AuthModal } from '#/components/auth/AuthModal'
import ListingCarouselSection from '#/components/listings/ListingCarouselSection'

function findListingById(listingId: string): ListingItem | null {
  for (const section of LISTING_SECTIONS) {
    const found = section.items.find((item) => item.id === listingId)
    if (found) return found
  }
  return null
}

function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({})
  const [authOpen, setAuthOpen] = useState(false)
  const [pendingListing, setPendingListing] = useState<ListingItem | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleToggleLike = (listingId: string) => {
    if (!isAuthenticated) {
      setPendingListing(findListingById(listingId))
      setAuthOpen(true)
      return
    }

    setLikedIds((prev) => ({
      ...prev,
      [listingId]: !prev[listingId],
    }))
  }

  const handleSelectItem = (item: ListingItem) => {
    console.log('Selected listing:', item.id)
  }

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)

    if (pendingListing) {
      setLikedIds((prev) => ({
        ...prev,
        [pendingListing.id]: true,
      }))
      setPendingListing(null)
    }

    setAuthOpen(false)
  }

  return (
    <>
      <main className="mx-auto max-w-360 space-y-10 px-6 py-7 pb-20 md:px-10">
        {LISTING_SECTIONS.map((section) => (
          <ListingCarouselSection
            key={section.id}
            section={section}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onSelectItem={handleSelectItem}
            isLoading={isLoading}
          />
        ))}
      </main>

      <AuthModal
        open={authOpen}
        pendingListing={pendingListing}
        onClose={() => {
          setAuthOpen(false)
          setPendingListing(null)
        }}
        onSuccessAuth={handleAuthSuccess}
      />
    </>
  )
}

export const Route = createFileRoute('/')({
  component: HomePage,
})
