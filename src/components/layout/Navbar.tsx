import { useState } from 'react'
import {
  Globe,
  Home,
  Building2,
  Sparkles,
  Bell,
  Menu,
  User,
  Search,
} from 'lucide-react'
import { NavTabButton } from './NavTabButton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

type TabId = 'all' | 'homes' | 'hotels' | 'experiences' | 'services'
type ActiveField = 'where' | 'when' | 'who' | null

interface NavbarProps {
  isLoading?: boolean
}

const NAV_TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: 'all',
    label: 'All',
    icon: <Globe size={24} className="text-amber-600" />,
  },
  {
    id: 'homes',
    label: 'Homes',
    icon: <Home size={24} className="text-rose-500" />,
  },
  {
    id: 'hotels',
    label: 'Hotels',
    icon: <Building2 size={24} className="text-sky-600" />,
  },
  {
    id: 'experiences',
    label: 'Experiences',
    icon: <Sparkles size={24} className="text-orange-500" />,
  },
  {
    id: 'services',
    label: 'Services',
    icon: <Bell size={24} className="text-slate-600" />,
  },
]

export function NavbarSkeleton() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-[#F7F7F7]/95 backdrop-blur">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        {/* Top Row */}
        <div className="flex h-16 items-center justify-between md:h-20">
          <Skeleton className="h-9 w-24 rounded-xl bg-gray-200/80" />

          <nav className="hidden items-center gap-5 md:flex lg:gap-7">
            {Array.from({ length: 5 }).map((_, i) => (
              <NavTabButton key={i} isLoading />
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Skeleton className="hidden h-9 w-24 rounded-full bg-gray-200/80 lg:block" />
            <Skeleton className="h-9 w-9 rounded-full bg-gray-200/80" />
            <Skeleton className="h-9 w-9 rounded-full bg-gray-200/80" />
          </div>
        </div>

        {/* Mobile Search Card Skeleton */}
        <div className="pb-3 md:hidden">
          <Card className="rounded-full border-gray-200/80 bg-white p-0 shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
            <CardContent className="flex items-center gap-3 px-4 py-2.5">
              <Skeleton className="h-5 w-5 shrink-0 rounded-full bg-gray-200/80" />
              <Skeleton className="h-3.5 w-32 rounded-full bg-gray-200/80" />
            </CardContent>
          </Card>
        </div>

        {/* Mobile Tabs Skeleton */}
        <nav className="flex items-center gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="shrink-0">
              <NavTabButton isLoading />
            </div>
          ))}
        </nav>

        {/* Desktop Search Pill Skeleton */}
        <div className="hidden justify-center pb-5 pt-1 md:flex">
          <Card className="h-16 w-full max-w-[820px] rounded-full border-gray-200/80 bg-white p-0 shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
            <CardHeader className="sr-only">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent className="flex h-full items-center px-6">
              <div className="flex flex-1 flex-col gap-1.5 pr-6">
                <Skeleton className="h-2.5 w-14 rounded-full bg-gray-200/80" />
                <Skeleton className="h-3 w-28 rounded-full bg-gray-200/80" />
              </div>

              <div className="h-8 w-px bg-gray-200" />

              <div className="flex flex-1 flex-col items-center gap-1.5 px-6">
                <Skeleton className="h-2.5 w-12 rounded-full bg-gray-200/80" />
                <Skeleton className="h-3 w-24 rounded-full bg-gray-200/80" />
              </div>

              <div className="h-8 w-px bg-gray-200" />

              <div className="flex flex-1 items-center justify-between gap-4 pl-6">
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-2.5 w-16 rounded-full bg-gray-200/80" />
                  <Skeleton className="h-3 w-24 rounded-full bg-gray-200/80" />
                </div>
                <Skeleton className="h-10 w-10 shrink-0 rounded-full bg-gray-200/80" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </header>
  )
}

export default function Navbar({ isLoading = false }: NavbarProps) {
  const [activeTab, setActiveTab] = useState<TabId>('all')
  const [activeField, setActiveField] = useState<ActiveField>(null)
  const [where, setWhere] = useState('')
  const [when, setWhen] = useState('')
  const [who, setWho] = useState('')

  if (isLoading) {
    return <NavbarSkeleton />
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ activeTab, where, when, who })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-[0_1px_12px_rgba(0,0,0,0.04)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
        {/* Top Row: Logo + Desktop Tabs + Actions */}
        <div className="flex h-16 items-center justify-between md:h-20">
          <a
            href="/"
            className="flex shrink-0 items-center gap-2 text-[#FF385C]"
          >
            <svg
              viewBox="0 0 32 32"
              width={32}
              height={32}
              style={{ width: 32, height: 32, minWidth: 32, flexShrink: 0 }}
              className="block fill-current"
              aria-hidden="true"
            >
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.172-.179h-.011l-.176.185c-2.044 2.1-4.267 3.42-6.414 3.615l-.28.019-.267.006C5.377 31 2.5 28.584 2.5 24.522l.005-.469c.026-.928.23-1.768.83-3.244l.216-.524c.966-2.298 6.083-12.989 7.707-16.034C12.537 1.963 13.992 1 16 1zm0 2c-1.239 0-2.053.539-2.987 2.21l-.523 1.008c-1.926 3.776-6.06 12.43-7.031 14.692l-.345.836c-.427 1.071-.573 1.655-.605 2.24l-.009.33v.206C4.5 27.395 6.411 29 8.857 29c1.773 0 3.87-1.236 5.831-3.354-2.295-2.938-3.855-6.45-3.855-8.91 0-2.913 1.933-5.386 5.178-5.42 3.223.034 5.156 2.507 5.156 5.42 0 2.456-1.555 5.96-3.855 8.907C19.277 27.766 21.37 29 23.142 29c2.447 0 4.358-1.605 4.358-4.478l-.004-.411c-.019-.672-.17-1.296-.714-2.62l-.248-.6c-1.065-2.478-5.804-12.324-7.318-15.144C18.053 3.539 17.24 3 16 3zm.01 10.316c-2.01.021-3.177 1.514-3.177 3.42 0 1.797 1.18 4.58 2.955 7.044l.21.287.174-.234c1.73-2.385 2.898-5.066 2.989-6.875l.006-.221c0-1.906-1.167-3.4-3.156-3.421h-.001z" />
            </svg>
            <span className="hidden text-[22px] font-bold tracking-tight sm:inline">
              airbnb
            </span>
          </a>

          <nav className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_TABS.map((tab) => (
              <NavTabButton
                key={tab.id}
                id={tab.id}
                label={tab.label}
                icon={tab.icon}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              />
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="hidden cursor-pointer rounded-full px-3.5 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 lg:inline-flex"
            >
              Become a host
            </button>
            <button
              type="button"
              aria-label="User"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 md:h-10 md:w-10"
            >
              <User size={18} className="text-gray-800" />
            </button>
            <button
              type="button"
              aria-label="Menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 md:h-10 md:w-10"
            >
              <Menu size={18} className="text-gray-800" />
            </button>
          </div>
        </div>

        {/* Mobile Search Pill (< md) */}
        <div className="pb-3 md:hidden">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
          >
            <Search size={18} className="shrink-0 text-gray-800" />
            <input
              type="text"
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              placeholder="Start your search"
              className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none"
            />
          </form>
        </div>

        {/* Mobile Scrollable Tabs (< md) */}
        <nav className="flex items-center gap-6 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
          {NAV_TABS.map((tab) => (
            <div key={tab.id} className="shrink-0">
              <NavTabButton
                id={tab.id}
                label={tab.label}
                icon={tab.icon}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              />
            </div>
          ))}
        </nav>

        {/* Desktop Search Pill (md+) */}
        <div className="hidden justify-center pb-5 pt-1 md:flex">
          <form
            onSubmit={handleSearch}
            className={`flex w-full max-w-[850px] items-center rounded-full border border-gray-200 shadow-[0_3px_12px_rgba(0,0,0,0.08)] transition-colors ${
              activeField ? 'bg-[#EBEBEB]' : 'bg-white'
            }`}
          >
            <label
              onClick={() => setActiveField('where')}
              className={`min-w-0 flex-1 cursor-pointer rounded-full px-6 py-3 transition-colors lg:px-7 ${
                activeField === 'where'
                  ? 'bg-white shadow-md'
                  : 'hover:bg-gray-100/80'
              }`}
            >
              <div className="text-[12px] font-semibold text-gray-900">
                Where
              </div>
              <input
                type="text"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
                placeholder="Search destinations"
                className="w-full truncate bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none"
              />
            </label>

            <div className="h-8 w-[1px] shrink-0 bg-gray-200" />

            <label
              onClick={() => setActiveField('when')}
              className={`min-w-0 flex-[0.9] cursor-pointer rounded-full px-5 py-3 transition-colors lg:px-6 ${
                activeField === 'when'
                  ? 'bg-white shadow-md'
                  : 'hover:bg-gray-100/80'
              }`}
            >
              <div className="text-[12px] font-semibold text-gray-900">
                When
              </div>
              <input
                type="text"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                placeholder="Add dates"
                className="w-full truncate bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none"
              />
            </label>

            <div className="h-8 w-[1px] shrink-0 bg-gray-200" />

            <div
              onClick={() => setActiveField('who')}
              className={`flex min-w-0 flex-[1.1] cursor-pointer items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 transition-colors lg:pl-6 ${
                activeField === 'who'
                  ? 'bg-white shadow-md'
                  : 'hover:bg-gray-100/80'
              }`}
            >
              <label className="min-w-0 flex-1 cursor-pointer">
                <div className="text-[12px] font-semibold text-gray-900">
                  Who
                </div>
                <input
                  type="text"
                  value={who}
                  onChange={(e) => setWho(e.target.value)}
                  placeholder="Add guests"
                  className="w-full truncate bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none"
                />
              </label>

              <button
                type="submit"
                aria-label="Search"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E11D48] text-white transition-colors hover:bg-[#BE123C] lg:h-12 lg:w-12"
              >
                <Search size={18} strokeWidth={2.5} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  )
}
