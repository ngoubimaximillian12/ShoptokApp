interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
  animation?: 'pulse' | 'wave'
}

export default function Skeleton({
  className = '',
  variant = 'rectangular',
  width,
  height,
  animation = 'pulse'
}: SkeletonProps) {
  const variants = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg'
  }

  const animations = {
    pulse: 'animate-pulse',
    wave: 'animate-shimmer'
  }

  return (
    <div
      className={`bg-gray-200 dark:bg-gray-700 ${variants[variant]} ${animations[animation]} ${className}`}
      style={{ width, height }}
    />
  )
}

// Preset skeleton components
export function ProductCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      <Skeleton height={200} variant="rectangular" />
      <div className="p-4 space-y-3">
        <Skeleton height={24} width="70%" />
        <Skeleton height={20} width="50%" />
        <Skeleton height={16} width="40%" />
        <div className="flex gap-2 mt-4">
          <Skeleton height={40} className="flex-1" />
          <Skeleton height={40} width={40} variant="circular" />
        </div>
      </div>
    </div>
  )
}

export function VideoCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      <Skeleton height={400} variant="rectangular" />
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Skeleton width={40} height={40} variant="circular" />
          <div className="flex-1 space-y-2">
            <Skeleton height={20} width="60%" />
            <Skeleton height={16} width="40%" />
          </div>
        </div>
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="80%" />
      </div>
    </div>
  )
}

export function ListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
      <Skeleton width={60} height={60} variant="circular" />
      <div className="flex-1 space-y-2">
        <Skeleton height={20} width="70%" />
        <Skeleton height={16} width="50%" />
      </div>
      <Skeleton width={80} height={36} />
    </div>
  )
}
