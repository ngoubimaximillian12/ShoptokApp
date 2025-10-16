const CACHE_NAME = 'shoptok-v1'
const STATIC_CACHE = 'shoptok-static-v1'
const DYNAMIC_CACHE = 'shoptok-dynamic-v1'

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/offline.html'
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...')
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('Service Worker: Caching static assets')
        return cache.addAll(STATIC_ASSETS)
      })
      .catch(err => console.log('Service Worker: Cache failed', err))
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...')
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== STATIC_CACHE && name !== DYNAMIC_CACHE)
          .map(name => caches.delete(name))
      )
    })
  )
  self.clients.claim()
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event
  
  // Skip non-GET requests
  if (request.method !== 'GET') return

  // Skip Chrome extensions
  if (request.url.startsWith('chrome-extension://')) return

  event.respondWith(
    caches.match(request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse
        }

        return fetch(request)
          .then(response => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type === 'error') {
              return response
            }

            // Clone the response
            const responseToCache = response.clone()

            // Cache dynamic content
            caches.open(DYNAMIC_CACHE)
              .then(cache => {
                cache.put(request, responseToCache)
              })

            return response
          })
          .catch(() => {
            // Return offline page for navigation requests
            if (request.mode === 'navigate') {
              return caches.match('/offline.html')
            }
          })
      })
  )
})

// Background sync
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync', event.tag)
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData())
  }
})

// Push notifications
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push notification received')
  const data = event.data ? event.data.json() : {}
  
  const options = {
    body: data.body || 'New notification from ShopTok',
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    vibrate: [200, 100, 200],
    data: data.url || '/',
    actions: [
      { action: 'open', title: 'Open', icon: '/icon-192x192.png' },
      { action: 'close', title: 'Close', icon: '/icon-192x192.png' }
    ]
  }

  event.waitUntil(
    self.registration.showNotification(data.title || 'ShopTok', options)
  )
})

// Notification click
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked')
  event.notification.close()

  if (event.action === 'open') {
    event.waitUntil(
      clients.openWindow(event.notification.data)
    )
  }
})

// Helper function for background sync
async function syncData() {
  try {
    // Implement your sync logic here
    console.log('Service Worker: Syncing data...')
    return Promise.resolve()
  } catch (error) {
    console.error('Service Worker: Sync failed', error)
    return Promise.reject(error)
  }
}
