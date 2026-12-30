import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  KeyRound,
  Map,
  MessageSquare,
  Search,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'

export interface ModalReviewItem {
  author: string
  tenure: string
  date: string
  rating?: number
  avatar?: string
  mentions: string[]
  text: string
  originalText?: string
}

interface ReviewsModalProps {
  open: boolean
  onClose: () => void
  rating: number
  reviewCount: number
  reviews: ModalReviewItem[]
  initialMention?: string | null
  initialShowHowReviewsWork?: boolean
  fallbackImage?: string
}

const LEFT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-left-laurel-32-3x.d074c7557225d2a0f3f1289a3dde7a7d.png?im_w=160'

const RIGHT_LAUREL_URL =
  'https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-right-laurel-32-3x.f972b95c999d29e144d9ef970585906d.png?im_w=160'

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

type SortMode = 'relevant' | 'newest' | 'highest'

export default function ReviewsModal({
  open,
  onClose,
  rating,
  reviewCount,
  reviews,
  initialMention = null,
  initialShowHowReviewsWork = false,
  fallbackImage,
}: ReviewsModalProps) {
  const [selectedMention, setSelectedMention] = useState<string | null>(
    initialMention,
  )
  const [sortBy, setSortBy] = useState<SortMode>('relevant')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showOriginalMap, setShowOriginalMap] = useState<
    Record<string, boolean>
  >({})
  const [showHowReviewsWork, setShowHowReviewsWork] = useState(
    Boolean(initialShowHowReviewsWork),
  )
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isScrolling, setIsScrolling] = useState(false)
  const [thumb, setThumb] = useState({
    topPx: 0,
    heightPx: 72,
    visible: false,
  })

  const scrollBodyRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const mentionsRef = useRef<HTMLDivElement | null>(null)
  const categoriesRef = useRef<HTMLDivElement | null>(null)
  const scrollTimerRef = useRef<number | null>(null)

  useEffect(() => {
    setSelectedMention(initialMention)
    if (!open) {
      setShowHowReviewsWork(false)
    } else if (initialShowHowReviewsWork) {
      setShowHowReviewsWork(true)
    }
  }, [initialMention, initialShowHowReviewsWork, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showHowReviewsWork) {
          setShowHowReviewsWork(false)
        } else {
          onClose()
        }
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, showHowReviewsWork])

  const syncMentionScroll = () => {
    const el = mentionsRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  const syncVerticalThumb = useCallback(() => {
    const el = scrollBodyRef.current
    const track = trackRef.current
    if (!el || !track) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const trackHeight = track.clientHeight
    if (scrollHeight <= clientHeight + 2 || trackHeight <= 0) {
      setThumb((prev) => ({ ...prev, visible: false }))
      return
    }
    const ratio = clientHeight / scrollHeight
    const heightPx = Math.max(
      38,
      Math.min(trackHeight * 0.5, ratio * trackHeight),
    )
    const maxScroll = scrollHeight - clientHeight
    const topPx = (scrollTop / maxScroll) * (trackHeight - heightPx)
    setThumb({ topPx, heightPx, visible: true })
  }, [])

  const handleBodyScroll = useCallback(() => {
    syncVerticalThumb()
    setIsScrolling(true)
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current)
    scrollTimerRef.current = window.setTimeout(() => {
      setIsScrolling(false)
    }, 900)
  }, [syncVerticalThumb])

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => {
      syncMentionScroll()
      syncVerticalThumb()
    })
    window.addEventListener('resize', syncVerticalThumb)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', syncVerticalThumb)
    }
  }, [open, syncVerticalThumb])

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = reviews.filter((rev) => {
      const matchMention =
        !selectedMention || rev.mentions.includes(selectedMention)
      const matchQuery =
        !q ||
        rev.author.toLowerCase().includes(q) ||
        rev.text.toLowerCase().includes(q) ||
        rev.tenure.toLowerCase().includes(q)
      return matchMention && matchQuery
    })

    if (sortBy === 'highest') {
      return [...list].sort((a, b) => (b.rating ?? 5) - (a.rating ?? 5))
    }
    if (sortBy === 'newest') {
      return [...list].reverse()
    }
    return list
  }, [reviews, selectedMention, searchQuery, sortBy])

  useEffect(() => {
    if (open) requestAnimationFrame(syncVerticalThumb)
  }, [filteredReviews.length, open, syncVerticalThumb])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${reviewCount} reviews`}
    >
      <style>{`
        .reviews-hide-native-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .reviews-hide-native-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div
        className="group relative max-h-[76vh] w-full max-w-[560px] overflow-hidden rounded-[24px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Inset compact pill scrollbar */}
        {thumb.visible && !showHowReviewsWork && (
          <div
            ref={trackRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[16px] right-[9px] bottom-[16px] z-20 w-[5px] rounded-full bg-transparent"
          >
            <div
              className={`w-full rounded-full transition-opacity duration-200 ${
                isScrolling
                  ? 'bg-[#6A6A6A]/85 opacity-100'
                  : 'bg-[#8E8E8E]/65 opacity-80 group-hover:opacity-100'
              }`}
              style={{
                height: `${thumb.heightPx}px`,
                transform: `translateY(${thumb.topPx}px)`,
              }}
            />
          </div>
        )}

        <div
          ref={scrollBodyRef}
          onScroll={handleBodyScroll}
          className={`reviews-hide-native-scroll max-h-[76vh] overflow-y-auto ${
            showHowReviewsWork ? 'pointer-events-none select-none' : ''
          }`}
        >
          {/* Top Hero */}
          <div className="relative bg-[#F5F3EC] px-4 pt-4 pb-5 sm:px-6">
            <button
              type="button"
              aria-label="Close reviews modal"
              onClick={onClose}
              className="absolute top-3.5 right-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] transition hover:bg-black/5"
            >
              <X size={17} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="relative flex items-center justify-center">
                <img
                  src={LEFT_LAUREL_URL}
                  alt=""
                  aria-hidden="true"
                  className="mr-1 h-[64px] w-[32px] object-contain sm:mr-1.5 sm:h-[72px] sm:w-[36px]"
                />
                <div className="text-[46px] font-bold leading-none tracking-[-0.03em] text-[#222222] sm:text-[54px]">
                  {rating.toFixed(2)}
                </div>
                <img
                  src={RIGHT_LAUREL_URL}
                  alt=""
                  aria-hidden="true"
                  className="ml-1 h-[64px] w-[32px] object-contain sm:ml-1.5 sm:h-[72px] sm:w-[36px]"
                />
              </div>

              <h2 className="mt-1.5 text-[18px] font-semibold text-[#222222]">
                Guest favorite
              </h2>
              <p className="mt-0.5 max-w-[340px] text-[13px] leading-[1.35] text-[#717171]">
                This home is in the{' '}
                <span className="font-semibold text-[#222222]">top 10%</span> of
                eligible listings based on ratings, reviews, and reliability
              </p>
              <button
                type="button"
                onClick={() => setShowHowReviewsWork(true)}
                className="mt-1 cursor-pointer text-[12px] font-medium text-[#222222] underline underline-offset-4"
              >
                How reviews work
              </button>
            </div>

            {/* Overall rating + categories */}
            <div className="relative mt-5 flex items-center">
              <div
                ref={categoriesRef}
                className="flex w-full items-stretch overflow-x-auto pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="w-28 shrink-0 border-r border-black/10 pr-3">
                  <div className="text-[11px] font-semibold text-[#222222]">
                    Overall rating
                  </div>
                  <div className="mt-1.5 space-y-0.5">
                    {[5, 4, 3, 2, 1].map((star, idx) => (
                      <div
                        key={star}
                        className="flex items-center gap-1.5 text-[10px]"
                      >
                        <span className="w-2.5 text-[#222222]">{star}</span>
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/10">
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
                  <div
                    key={label}
                    className="flex w-24 shrink-0 flex-col justify-between border-r border-black/10 px-3 last:border-r-0"
                  >
                    <div>
                      <div className="text-[11px] font-semibold text-[#222222]">
                        {label}
                      </div>
                      <div className="mt-0.5 text-[12px] font-semibold text-[#222222]">
                        {score}
                      </div>
                    </div>
                    <Icon
                      size={16}
                      strokeWidth={1.6}
                      className="mt-2.5 text-[#222222]"
                    />
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-y-0 right-0 flex w-11 items-center justify-end bg-gradient-to-l from-[#F5F3EC] via-[#F5F3EC]/90 to-transparent">
                <button
                  type="button"
                  aria-label="Scroll rating categories"
                  onClick={() =>
                    categoriesRef.current?.scrollBy({
                      left: 180,
                      behavior: 'smooth',
                    })
                  }
                  className="pointer-events-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#222222] shadow-sm"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-5 px-4 py-5 pr-6 sm:px-6 sm:pr-7">
            {/* Guests mention pills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-[#222222]">
                  Guests mention
                </h3>
                {selectedMention && (
                  <button
                    type="button"
                    onClick={() => setSelectedMention(null)}
                    className="cursor-pointer text-[12px] font-medium text-[#222222] underline"
                  >
                    Clear ({selectedMention})
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                {canScrollLeft && (
                  <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-11 items-center justify-start bg-gradient-to-r from-white via-white/90 to-transparent">
                    <button
                      type="button"
                      aria-label="Scroll mentions left"
                      onClick={() =>
                        mentionsRef.current?.scrollBy({
                          left: -200,
                          behavior: 'smooth',
                        })
                      }
                      className="pointer-events-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-sm"
                    >
                      <ChevronLeft size={14} />
                    </button>
                  </div>
                )}

                <div
                  ref={mentionsRef}
                  onScroll={syncMentionScroll}
                  className="flex items-center gap-2 overflow-x-auto px-0.5 py-1.5 pr-11 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {GUEST_MENTIONS.map((m) => {
                    const active = selectedMention === m.label
                    return (
                      <button
                        key={m.label}
                        type="button"
                        onClick={() =>
                          setSelectedMention(active ? null : m.label)
                        }
                        className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12px] transition ${
                          active
                            ? 'bg-[#222222] font-medium text-white shadow-sm'
                            : 'bg-white text-[#222222] shadow-[0_2px_8px_rgba(0,0,0,0.07)] ring-1 ring-black/5 hover:shadow-[0_3px_10px_rgba(0,0,0,0.11)]'
                        }`}
                      >
                        <span aria-hidden="true">{m.icon}</span>
                        <span className="font-medium">{m.label}</span>
                        <span
                          className={
                            active ? 'text-white/80' : 'text-[#717171]'
                          }
                        >
                          {m.count}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {canScrollRight && (
                  <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-11 items-center justify-end bg-gradient-to-l from-white via-white/90 to-transparent">
                    <button
                      type="button"
                      aria-label="Scroll mentions right"
                      onClick={() =>
                        mentionsRef.current?.scrollBy({
                          left: 200,
                          behavior: 'smooth',
                        })
                      }
                      className="pointer-events-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-sm"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews header + Sort + Search */}
            <div className="space-y-4 border-t border-gray-200 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[18px] font-semibold text-[#222222]">
                  {reviewCount} reviews
                </h3>

                <div className="flex items-center gap-2">
                  {searchOpen ? (
                    <div className="flex items-center gap-1.5 rounded-full border border-[#DDDDDD] bg-white px-3 py-1">
                      <Search size={13} className="text-[#717171]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search reviews"
                        autoFocus
                        className="w-28 bg-transparent text-[12px] text-[#222222] focus:outline-none sm:w-36"
                      />
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => {
                          setSearchQuery('')
                          setSearchOpen(false)
                        }}
                        className="cursor-pointer text-[#717171] hover:text-[#222222]"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-label="Search reviews"
                      onClick={() => setSearchOpen(true)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F7F7F7] text-[#222222] transition hover:bg-[#EBEBEB]"
                    >
                      <Search size={15} />
                    </button>
                  )}

                  <div className="relative">
                    <select
                      aria-label="Sort reviews"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortMode)}
                      className="cursor-pointer appearance-none rounded-full border border-[#DDDDDD] bg-white py-1.5 pr-7 pl-3 text-[12px] font-medium text-[#222222] focus:border-[#222222] focus:outline-none"
                    >
                      <option value="relevant">Most relevant</option>
                      <option value="newest">Most recent</option>
                      <option value="highest">Highest rated</option>
                    </select>
                    <ChevronDown
                      size={13}
                      className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[#222222]"
                    />
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {filteredReviews.length === 0 ? (
                  <p className="py-6 text-center text-[13px] text-[#717171]">
                    No reviews match your current filter.
                  </p>
                ) : (
                  filteredReviews.map((rev, idx) => {
                    const key = `${rev.author}-${idx}`
                    const showingOriginal = Boolean(showOriginalMap[key])
                    const bodyText =
                      showingOriginal && rev.originalText
                        ? rev.originalText
                        : rev.text

                    return (
                      <article key={key} className="space-y-2 py-5 first:pt-1">
                        <div className="flex items-center gap-3">
                          {rev.avatar ? (
                            <img
                              src={rev.avatar}
                              alt={rev.author}
                              onError={(e) => {
                                if (fallbackImage) {
                                  e.currentTarget.src = fallbackImage
                                }
                              }}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] text-[14px] font-semibold text-[#222222]">
                              {rev.author.slice(0, 1).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <h4 className="text-[14px] font-semibold text-[#222222]">
                              {rev.author}
                            </h4>
                            <p className="text-[12px] text-[#717171]">
                              {rev.tenure}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-[12px] text-[#717171]">
                          <span className="tracking-tight text-[#222222]">
                            {'★'.repeat(rev.rating ?? 5)}
                          </span>
                          <span>·</span>
                          <span>{rev.date}</span>
                        </div>

                        <p className="whitespace-pre-line text-[13.5px] leading-[1.55] text-[#222222]">
                          {bodyText}
                        </p>

                        {rev.originalText && (
                          <div className="flex items-center gap-2 text-[12px] text-[#717171]">
                            <span>Translated</span>
                            <button
                              type="button"
                              onClick={() =>
                                setShowOriginalMap((prev) => ({
                                  ...prev,
                                  [key]: !prev[key],
                                }))
                              }
                              className="cursor-pointer font-semibold text-[#222222] underline underline-offset-2"
                            >
                              {showingOriginal
                                ? 'Show translation'
                                : 'Show original'}
                            </button>
                          </div>
                        )}
                      </article>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Nested floating card inside ReviewsModal */}
        {showHowReviewsWork && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center bg-black/20 p-5"
            onClick={() => setShowHowReviewsWork(false)}
          >
            <div
              className="relative w-full max-w-[460px] rounded-[28px] bg-white px-7 pt-6 pb-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="How reviews work"
            >
              <button
                type="button"
                aria-label="Close How reviews work"
                onClick={() => setShowHowReviewsWork(false)}
                className="absolute top-5 right-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] transition hover:bg-[#F7F7F7]"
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
                  Relevancy is based on recency, length, and information that
                  you provide to us, such as your booking search, your country,
                  and your language preferences.
                </p>

                <p>
                  Only the guest who booked the reservation can leave a review,
                  and Airbnb only moderates reviews flagged for not following
                  our policies.
                </p>

                <p>
                  To be eligible for a percentile ranking or guest favorite
                  label, listings need at least 5 reviews in the last 4 years.
                  Criteria is subject to change.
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
      </div>
    </div>
  )
}
