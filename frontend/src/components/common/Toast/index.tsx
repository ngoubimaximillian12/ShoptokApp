import { CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react'

interface ToastProps {
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
}

export default function Toast({ type, message }: ToastProps) {
  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
  }

  return (
    <div className="flex items-center gap-3 bg-white rounded-lg shadow-xl p-4 min-w-[300px]">
      {icons[type]}
      <span className="text-gray-900 font-medium">{message}</span>
    </div>
  )
}
