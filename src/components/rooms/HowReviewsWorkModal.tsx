import { useEffect } from 'react'
import { X } from 'lucide-react'

interface HowReviewsWorkModalProps {
  open: boolean
  onClose: () => void
}

export default function HowReviewsWorkModal({
  open,
  onClose,
}: HowReviewsWorkModalProps) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="How reviews work"
    >
      <div
        className="relative w-full max-w-[440px] rounded-[28px] bg-white px-8 pt-6 pb-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close How reviews work modal"
          onClick={onClose}
          className="-ml-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#222222] transition hover:bg-[#F7F7F7]"
        >
          <X size={18} />
        </button>

        <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#222222]">
          How reviews work
        </h3>

        <div className="mt-4 space-y-4 text-[14px] leading-[1.65] text-[#222222]">
          <p>
            Reviews from past guests help our community learn more about each
            home. By default, reviews are sorted by relevancy. Relevancy is
            based on recency, length, and information that you provide to us,
            such as your booking search, your country, and your language
            preferences.
          </p>

          <p>
            Only the guest who booked the reservation can leave a review, and
            Airbnb only moderates reviews flagged for not following our
            policies.
          </p>

          <p>
            To be eligible for a percentile ranking or guest favorite label,
            listings need at least 5 reviews in the last 4 years. Criteria is
            subject to change.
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
  )
}
