/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { Menu, User, Search, Home } from 'lucide-react'
import { NavTabButton } from './NavTabButton'
import { Skeleton } from '@/components/ui/skeleton'
import RoomSubNav from '#/components/rooms/RoomSubNav'
import type { RoomSectionId } from '#/components/rooms/RoomSubNav'

type TabId = 'all' | 'homes' | 'hotels' | 'experiences' | 'services'
type ActiveField = 'where' | 'when' | 'third' | null

interface NavbarProps {
  isLoading?: boolean
  onOpenAuth?: () => void
}

const NAV_TABS: { id: TabId; label: string; iconUrl: string }[] = [
  {
    id: 'all',
    label: 'All',
    iconUrl:
      'https://a0.muscache.com/im/pictures/AirbnbPlatformAssets/AirbnbPlatformAssets-search-bar-icons/original/e2e1c806-2c65-4f0f-a85a-a7ae9a20d2e6.png?im_w=120',
  },
  {
    id: 'homes',
    label: 'Homes',
    iconUrl:
      'https://a0.muscache.com/im/pictures/AirbnbPlatformAssets/AirbnbPlatformAssets-search-bar-icons/original/3afe83ba-9aab-403b-a6f6-e4f557d74fc7.png?im_w=120',
  },
  {
    id: 'hotels',
    label: 'Hotels',
    iconUrl:
      'https://a0.muscache.com/im/pictures/AirbnbPlatformAssets/AirbnbPlatformAssets-orthographic-images/original/8a4093e0-1f52-4bde-a676-520a2a61c9de.png?im_w=120',
  },
  {
    id: 'experiences',
    label: 'Experiences',
    iconUrl:
      'https://a0.muscache.com/im/pictures/AirbnbPlatformAssets/AirbnbPlatformAssets-search-bar-icons/original/20e459e2-008c-42a1-a674-8b00fd841c2f.png?im_w=120',
  },
  {
    id: 'services',
    label: 'Services',
    iconUrl:
      'https://a0.muscache.com/im/pictures/AirbnbPlatformAssets/AirbnbPlatformAssets-search-bar-icons/original/e048a726-9fe8-4d55-812f-173427f08588.png?im_w=120',
  },
]

function TabIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      className="h-[48px] w-[48px] select-none object-contain"
    />
  )
}

export function NavbarSkeleton() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-10">
        <div className="flex h-16 items-center justify-between md:h-24">
          <div className="flex items-center gap-2">
            <Skeleton className="h-11 w-11 rounded-lg bg-gray-200/80" />
            <Skeleton className="hidden h-7 w-24 rounded-md bg-gray-200/80 sm:block" />
          </div>
          <nav className="hidden items-center gap-7 md:flex lg:gap-10">
            {Array.from({ length: 5 }).map((_, i) => (
              <NavTabButton key={i} isLoading />
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <Skeleton className="hidden h-10 w-32 rounded-full bg-gray-200/80 lg:block" />
            <Skeleton className="h-11 w-11 rounded-full bg-gray-200/80" />
            <Skeleton className="h-11 w-11 rounded-full bg-gray-200/80" />
          </div>
        </div>
        <div className="hidden justify-center pb-5 pt-1 md:flex">
          <div className="flex h-[70px] w-full max-w-[850px] items-center rounded-full border border-gray-200 bg-white px-7 shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <div className="flex flex-1 flex-col gap-1.5 pr-6">
              <Skeleton className="h-3 w-12 rounded-full bg-gray-200/80" />
              <Skeleton className="h-3.5 w-32 rounded-full bg-gray-200/80" />
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex flex-1 flex-col gap-1.5 px-6">
              <Skeleton className="h-3 w-11 rounded-full bg-gray-200/80" />
              <Skeleton className="h-3.5 w-24 rounded-full bg-gray-200/80" />
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex flex-1 items-center justify-between gap-4 pl-6">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-3 w-24 rounded-full bg-gray-200/80" />
                <Skeleton className="h-3.5 w-24 rounded-full bg-gray-200/80" />
              </div>
              <Skeleton className="h-12 w-12 shrink-0 rounded-full bg-gray-200/80" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default function Navbar({ isLoading = false, onOpenAuth }: NavbarProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isRoomDetail = pathname.startsWith('/rooms/')

  const [showRoomSubNav, setShowRoomSubNav] = useState(false)
  const [activeRoomSection, setActiveRoomSection] =
    useState<RoomSectionId>('photos')

  const [isScrolled, setIsScrolled] = useState(false)
  const [forceExpanded, setForceExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState<TabId>('all')
  const [activeField, setActiveField] = useState<ActiveField>(null)
  const [where, setWhere] = useState('')
  const [when, setWhen] = useState('')
  const [thirdField, setThirdField] = useState('')

  useEffect(() => {
    let rafId: number | null = null

    const syncScroll = () => {
      rafId = null
      const y = window.scrollY

      setIsScrolled((prev) => {
        // Dead zone (hysteresis) keeps it smooth without bouncing at boundaries
        if (!prev && y > 72) return true
        if (prev && y < 18) {
          setForceExpanded(false)
          return false
        }
        return prev
      })
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(syncScroll)
    }

    setIsScrolled(window.scrollY > 72)

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!isRoomDetail) {
      setShowRoomSubNav(false)
      return
    }

    const syncFromDomAndEvents = (e?: Event) => {
      const customEvent = e as CustomEvent<{ passed?: boolean }> | undefined
      if (typeof customEvent?.detail?.passed === 'boolean') {
        setShowRoomSubNav(customEvent.detail.passed)
        return
      }
      setShowRoomSubNav(document.body.dataset.roomSubnavActive === 'true')
    }

    const onActiveSection = (e: Event) => {
      const customEvent = e as CustomEvent<{ section?: RoomSectionId }>
      if (customEvent.detail?.section) {
        setActiveRoomSection(customEvent.detail.section)
      }
    }

    syncFromDomAndEvents()
    window.addEventListener('room-gallery-passed', syncFromDomAndEvents)
    window.addEventListener('room-subnav-change', syncFromDomAndEvents)
    window.addEventListener('room-active-section', onActiveSection)

    return () => {
      window.removeEventListener('room-gallery-passed', syncFromDomAndEvents)
      window.removeEventListener('room-subnav-change', syncFromDomAndEvents)
      window.removeEventListener('room-active-section', onActiveSection)
    }
  }, [isRoomDetail])

  if (isLoading) return <NavbarSkeleton />

  const handleJumpToSection = (section: RoomSectionId) => {
    setActiveRoomSection(section)
    const el = document.getElementById(`room-${section}`)
    if (!el) return

    const top = el.getBoundingClientRect().top + window.scrollY - 64
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }

  if (isRoomDetail && showRoomSubNav) {
    return (
      <RoomSubNav
        activeSection={activeRoomSection}
        onSelect={handleJumpToSection}
        showReserveBar={false}
      />
    )
  }

  const showCompact = isRoomDetail || (isScrolled && !forceExpanded)

  const thirdLabel = activeTab === 'services' ? 'Type of service' : 'Who'
  const thirdPlaceholder =
    activeTab === 'services' ? 'Add service' : 'Add guests'

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ activeTab, where, when, [thirdLabel]: thirdField })
  }

  const handleCompactClick = (field: ActiveField) => {
    if (isRoomDetail) return
    setForceExpanded(true)
    setActiveField(field)
  }

  return (
    <header
      className={`${
        isRoomDetail ? 'relative' : 'sticky top-0 z-50'
      } w-full border-b border-gray-200 bg-white shadow-[0_1px_12px_rgba(0,0,0,0.04)] transition-shadow duration-200`}
    >
      <div
        className={`mx-auto px-4 sm:px-6 md:px-10 ${
          isRoomDetail ? 'max-w-6xl' : 'max-w-[1600px]'
        }`}
      >
        {/* Top Row */}
        <div
          className={`flex items-center justify-between gap-2 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-4 ${
            showCompact ? 'h-16 md:h-[72px]' : 'h-16 md:h-24'
          }`}
        >
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-[#FF385C]"
          >
            <svg
              viewBox="0 0 32 32"
              width={showCompact ? 34 : 44}
              height={showCompact ? 34 : 44}
              className="block shrink-0 fill-current transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              aria-hidden="true"
            >
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.185c-2.044 2.1-4.267 3.42-6.414 3.615l-.28.019-.267.006C5.377 31 2.5 28.584 2.5 24.522l.005-.469c.026-.928.23-1.768.83-3.244l.216-.524c.966-2.298 6.083-12.989 7.707-16.034C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-2.987 2.21l-.523 1.008c-1.926 3.776-6.06 12.43-7.031 14.692l-.345.836c-.427 1.071-.573 1.655-.605 2.24l-.009.33v.206C4.5 27.395 6.411 29 8.857 29c1.773 0 3.87-1.236 5.831-3.354-2.295-2.938-3.855-6.45-3.855-8.91 0-2.913 1.933-5.386 5.178-5.42 3.223.034 5.156 2.507 5.156 5.42 0 2.456-1.555 5.96-3.855 8.907C19.277 27.766 21.37 29 23.142 29c2.447 0 4.358-1.605 4.358-4.478l-.004-.411c-.019-.672-.17-1.296-.714-2.62l-.248-.6c-1.065-2.478-5.804-12.324-7.318-15.144C18.053 3.539 17.24 3 16 3zm.01 10.316c-2.01.021-3.177 1.514-3.177 3.42 0 1.797 1.18 4.58 2.955 7.044l.21.287.174-.234c1.73-2.385 2.898-5.066 2.989-6.875l.006-.221c0-1.906-1.167-3.4-3.156-3.421h-.001z" />
            </svg>
            <span
              className={`hidden font-bold tracking-tight transition-[font-size] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inline ${
                showCompact ? 'text-[22px]' : 'text-[28px]'
              }`}
            >
              airbnb
            </span>
          </Link>

          {/* Center Slot: Smoothly crossfades Compact Pill <-> Nav Tabs */}
          <div className="relative flex min-w-0 flex-1 items-center justify-center">
            <div
              className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showCompact
                  ? 'pointer-events-auto scale-100 opacity-100'
                  : 'pointer-events-none absolute scale-95 opacity-0'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pl-3.5 pr-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_3px_14px_rgba(0,0,0,0.1)] sm:gap-3 sm:pl-4 sm:pr-2">
                <button
                  type="button"
                  onClick={() => handleCompactClick('where')}
                  className={`flex cursor-pointer items-center gap-2 whitespace-nowrap font-medium sm:inline-flex ${
                    where
                      ? 'text-[12px] text-[#222222]'
                      : 'text-[15px] text-[#717171]'
                  }`}
                >
                  <Home size={16} className="shrink-0 text-[#E00B41]" />
                  <span>{where || 'Anywhere'}</span>
                </button>
                <span className="hidden h-5 w-px bg-gray-200 sm:inline" />
                <button
                  type="button"
                  onClick={() => handleCompactClick('when')}
                  className={`hidden cursor-pointer whitespace-nowrap font-medium sm:inline ${
                    when
                      ? 'text-[12px] text-[#222222]'
                      : 'text-[15px] text-[#717171]'
                  }`}
                >
                  {when || 'Anytime'}
                </button>
                <span className="hidden h-5 w-px bg-gray-200 sm:inline" />
                <button
                  type="button"
                  onClick={() => handleCompactClick('third')}
                  className={`hidden cursor-pointer whitespace-nowrap font-medium sm:inline ${
                    thirdField
                      ? 'text-[12px] text-[#222222]'
                      : 'text-[15px] text-[#717171]'
                  }`}
                >
                  {thirdField || 'Add guests'}
                </button>
                <button
                  type="button"
                  aria-label="Search"
                  onClick={() => handleCompactClick('where')}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E00B41] text-[15px] font-medium text-white"
                >
                  <Search size={15} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <nav
              className={`hidden items-center gap-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex lg:gap-10 ${
                showCompact
                  ? 'pointer-events-none absolute -translate-y-2 scale-95 opacity-0'
                  : 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              }`}
            >
              {NAV_TABS.map((tab) => (
                <NavTabButton
                  key={tab.id}
                  label={tab.label}
                  icon={<TabIcon src={tab.iconUrl} alt={tab.label} />}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                />
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden cursor-pointer items-center whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-[500] leading-none text-[#222222] hover:bg-gray-100 lg:inline-flex"
            >
              Become a host
            </button>
            <button
              type="button"
              aria-label="User"
              onClick={onOpenAuth}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-gray-100 sm:h-11 sm:w-11"
            >
              <User size={20} className="text-[#222222]" />
            </button>
            <button
              type="button"
              aria-label="Menu"
              onClick={onOpenAuth}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 sm:h-11 sm:w-11"
            >
              <Menu size={20} className="text-[#222222]" />
            </button>
          </div>
        </div>

        {/* Collapsible Search Section (CSS grid-rows for smooth height + opacity) */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showCompact
              ? 'pointer-events-none grid-rows-[0fr] opacity-0'
              : 'grid-rows-[1fr] opacity-100'
          }`}
        >
          <div className="overflow-hidden">
            {/* Mobile Search Pill */}
            <div className="pb-3 md:hidden">
              <form
                onSubmit={handleSearch}
                className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
              >
                <Search size={22} className="shrink-0 text-[#222222]" />
                <input
                  type="text"
                  value={where}
                  onChange={(e) => setWhere(e.target.value)}
                  placeholder="Start your search"
                  className="w-full bg-transparent text-[15px] text-[#222222] placeholder:text-[#717171] focus:outline-none"
                />
              </form>
            </div>

            {/* Mobile Tabs */}
            <nav className="flex items-center gap-6 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
              {NAV_TABS.map((tab) => (
                <div key={tab.id} className="shrink-0">
                  <NavTabButton
                    label={tab.label}
                    icon={<TabIcon src={tab.iconUrl} alt={tab.label} />}
                    active={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                  />
                </div>
              ))}
            </nav>

            {/* Desktop Search Pill */}
            <div className="hidden justify-center pb-5 pt-1 md:flex">
              <form
                onSubmit={handleSearch}
                className={`flex h-[70px] w-full max-w-[850px] items-center rounded-full border border-gray-200 shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-colors ${
                  activeField ? 'bg-[#EBEBEB]' : 'bg-white'
                }`}
              >
                <label
                  onClick={() => setActiveField('where')}
                  className={`min-w-0 flex-1 cursor-pointer rounded-full px-7 py-2.5 transition-colors ${
                    activeField === 'where'
                      ? 'bg-white shadow-md'
                      : 'hover:bg-gray-100/80'
                  }`}
                >
                  <div className="text-[12px] font-semibold text-[#222222]">
                    Where
                  </div>
                  <input
                    type="text"
                    value={where}
                    onChange={(e) => setWhere(e.target.value)}
                    placeholder="Search destinations"
                    className="w-full truncate bg-transparent text-[15px] text-[#717171] placeholder:text-[#717171] focus:outline-none"
                  />
                </label>

                <div className="h-8 w-px shrink-0 bg-gray-200" />

                <label
                  onClick={() => setActiveField('when')}
                  className={`min-w-0 flex-1 cursor-pointer rounded-full px-7 py-2.5 transition-colors ${
                    activeField === 'when'
                      ? 'bg-white shadow-md'
                      : 'hover:bg-gray-100/80'
                  }`}
                >
                  <div className="text-[12px] font-semibold text-[#222222]">
                    When
                  </div>
                  <input
                    type="text"
                    value={when}
                    onChange={(e) => setWhen(e.target.value)}
                    placeholder="Add dates"
                    className="w-full truncate bg-transparent text-[15px] text-[#717171] placeholder:text-[#717171] focus:outline-none"
                  />
                </label>

                <div className="h-8 w-px shrink-0 bg-gray-200" />

                <div
                  onClick={() => setActiveField('third')}
                  className={`flex min-w-0 flex-[1.15] cursor-pointer items-center justify-between gap-3 rounded-full py-1.5 pl-7 pr-2.5 transition-colors ${
                    activeField === 'third'
                      ? 'bg-white shadow-md'
                      : 'hover:bg-gray-100/80'
                  }`}
                >
                  <label className="min-w-0 flex-1 cursor-pointer">
                    <div className="text-[12px] font-semibold text-[#222222]">
                      {thirdLabel}
                    </div>
                    <input
                      type="text"
                      value={thirdField}
                      onChange={(e) => setThirdField(e.target.value)}
                      placeholder={thirdPlaceholder}
                      className="w-full truncate bg-transparent text-[15px] text-[#717171] placeholder:text-[#717171] focus:outline-none"
                    />
                  </label>
                  <button
                    type="submit"
                    aria-label="Search"
                    className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E00B41] text-[15px] font-medium text-white transition-colors hover:bg-[#C60A3A]"
                  >
                    <Search size={22} strokeWidth={2.5} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
