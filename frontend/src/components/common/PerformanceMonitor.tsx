import { useEffect } from 'react'
import { usePerformance } from '@/hooks/usePerformance'

export function PerformanceMonitor() {
  const metrics = usePerformance()

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return
    
    console.log('Performance Metrics:', metrics)
  }, [metrics])

  if (process.env.NODE_ENV === 'production') return null

  return null
}

export default PerformanceMonitor
