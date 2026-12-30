import { Skeleton } from '@/components/ui/skeleton'

interface NavTabButtonProps {
  label?: string
  icon?: React.ReactNode
  active?: boolean
  onClick?: () => void
  isLoading?: boolean
  className?: string
}

export function NavTabButtonSkeleton() {
  return (
    <div className="flex items-center gap-3 pb-3 pt-1">
      <Skeleton className="h-[48px] w-[48px] rounded-xl bg-gray-200/80" />
      <Skeleton className="h-4 w-16 rounded-full bg-gray-200/80" />
    </div>
  )
}

export function NavTabButton({
  label,
  icon,
  active = false,
  onClick,
  isLoading = false,
  className,
}: NavTabButtonProps) {
  if (isLoading) {
    return <NavTabButtonSkeleton />
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex cursor-pointer items-center gap-3 border-b-2 pb-3 pt-1 text-[15px] font-medium transition-colors ${
        active
          ? 'border-[#222222] text-[#111111]'
          : 'border-transparent text-[#717171] hover:text-[#111111]'
      }`}
    >
      <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-125 [&>img]:h-[48px] [&>img]:w-[48px] [&>svg]:h-[48px] [&>svg]:w-[48px]">
        {icon}
      </span>
      <span
        className={`origin-left whitespace-nowrap text-[15px] font-medium transition-all duration-200 ease-out group-hover:scale-[1.06] group-hover:font-semibold ${className ?? ''}`}
      >
        {label}
      </span>
    </button>
  )
}
