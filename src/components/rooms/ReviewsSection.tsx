import { useState } from 'react'
import ReviewsModal from './ReviewsModal'
import type {ModalReviewItem} from './ReviewsModal';

interface ReviewsSectionProps {
  rating: number
  reviewCount: number
  reviews: ModalReviewItem[]
  fallbackImage?: string
}

export default function ReviewsSection({
  rating,
  reviewCount,
  reviews,
  fallbackImage,
}: ReviewsSectionProps) {
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false)
  const [openHowReviewsOnModal, setOpenHowReviewsOnModal] = useState(false)

  return (
    <section className="border-t border-gray-200 py-8">
      <div className="mt-2 flex flex-wrap items-center gap-5">
        <button
          type="button"
          onClick={() => {
            setOpenHowReviewsOnModal(false)
            setReviewsModalOpen(true)
          }}
          className="cursor-pointer rounded-xl bg-[#F2F2F2] px-5 py-3 text-[15px] font-semibold text-[#222222] transition hover:bg-[#E8E8E8]"
        >
          Show all {reviewCount} reviews
        </button>

        <button
          type="button"
          onClick={() => {
            setOpenHowReviewsOnModal(true)
            setReviewsModalOpen(true)
          }}
          className="cursor-pointer text-[14px] text-[#222222] underline underline-offset-4 hover:text-black"
        >
          How reviews work
        </button>
      </div>

      <ReviewsModal
        open={reviewsModalOpen}
        onClose={() => {
          setReviewsModalOpen(false)
          setOpenHowReviewsOnModal(false)
        }}
        rating={rating}
        reviewCount={reviewCount}
        reviews={reviews}
        initialShowHowReviewsWork={openHowReviewsOnModal}
        fallbackImage={fallbackImage}
      />
    </section>
  )
}
