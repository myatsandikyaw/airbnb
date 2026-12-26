import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface NavTabButtonProps {
  id?: string
  label?: string
  icon?: React.ReactNode
  active?: boolean
  onClick?: () => void
  isLoading?: boolean
}

export function NavTabButtonSkeleton() {
  return (
    <Card className="border-0 bg-transparent p-0 shadow-none">
      <CardContent className="flex items-center gap-2 p-1">
        <Skeleton className="h-5 w-5 rounded-full bg-gray-200/80" />
        <Skeleton className="h-3.5 w-12 rounded-full bg-gray-200/80" />
      </CardContent>
    </Card>
  )
}

export function NavTabButton({
  label,
  icon,
  active = false,
  onClick,
  isLoading = false,
}: NavTabButtonProps) {
  if (isLoading) {
    return <NavTabButtonSkeleton />
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex cursor-pointer flex-col items-center gap-1.5 border-b-2 pb-2 pt-1 text-xs font-medium transition-colors ${
        active
          ? 'border-gray-900 text-gray-900'
          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-900'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}
