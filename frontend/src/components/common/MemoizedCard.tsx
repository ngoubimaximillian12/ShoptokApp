import { memo, ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

const MemoizedCard = memo(({ children, className = '', onClick }: CardProps) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
})

MemoizedCard.displayName = 'MemoizedCard'

export default MemoizedCard
