import { useState, useMemo } from 'react'
import { Search, Filter, Grid, List } from 'lucide-react'
import Button from '@/components/common/Button'
import { ProductCardSkeleton } from '@/components/common/Skeleton'

const Browse = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [loading, setLoading] = useState(false)

  const mockProducts: any[] = []

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Browse Products</h1>
      <div className="text-center py-12">
        <p className="text-gray-500">No products available</p>
      </div>
    </div>
  )
}

export default Browse
