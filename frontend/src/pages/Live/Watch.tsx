import { useParams } from 'react-router-dom'

export default function LiveWatch() {
  const { id } = useParams()
  
  return (
    <div className="h-screen bg-black flex">
      <div className="flex-1 flex items-center justify-center">
        <div className="text-white">
          <h1 className="text-2xl font-bold mb-4">Live Stream {id}</h1>
          <p className="text-white/60">Live streaming interface coming soon...</p>
        </div>
      </div>
      <div className="w-80 bg-gray-900 text-white p-4">
        <h3 className="font-bold mb-4">Live Chat</h3>
        <p className="text-white/60 text-sm">Chat messages will appear here...</p>
      </div>
    </div>
  )
}
