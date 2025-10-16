export default function LiveBrowse() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Live Streams</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="aspect-video bg-gray-200 relative">
              <span className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 text-sm rounded">
                LIVE
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-semibold">Live Stream {i}</h3>
              <p className="text-gray-600 text-sm">1.2K viewers</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
