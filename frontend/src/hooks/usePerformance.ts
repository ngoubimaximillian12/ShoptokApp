import { useEffect, useState } from 'react'

export function usePerformance() {
  const [metrics, setMetrics] = useState({})

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      return
    }

    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        console.log(entry)
      })
    })

    observer.observe({ entryTypes: ['measure', 'navigation'] })

    return () => observer.disconnect()
  }, [])

  return metrics
}
