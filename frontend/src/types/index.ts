export interface User {
  id: string
  username: string
  email: string
  avatar?: string
  bio?: string
  followers: number
  following: number
  verified: boolean
  points: number
  level: string
}

export interface Video {
  id: string
  url: string
  thumbnail: string
  title: string
  description: string
  likes: number
  comments: number
  shares: number
  views: number
  user: User
  products: Product[]
  liked?: boolean
  saved?: boolean
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  rating: number
  reviews: number
  inStock: boolean
  seller: User
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  name: string
  options: string[]
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  variant?: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
}

export interface LiveStream {
  id: string
  title: string
  thumbnail: string
  user: User
  viewers: number
  isLive: boolean
  products: Product[]
}

export interface Comment {
  id: string
  user: User
  text: string
  likes: number
  replies: Comment[]
  createdAt: string
}

export interface Notification {
  id: string
  type: 'like' | 'comment' | 'follow' | 'order' | 'live'
  message: string
  read: boolean
  createdAt: string
  link?: string
}
