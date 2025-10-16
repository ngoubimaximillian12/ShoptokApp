import { useEffect, useState } from 'react'
import { X, Keyboard } from 'lucide-react'

export default function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Show shortcuts modal with Shift + ?
      if (e.shiftKey && e.key === '?') {
        e.preventDefault()
        setIsOpen(true)
      }
      
      // Close with Escape
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 p-3 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-700 focus:ring-4 focus:ring-primary-500 z-40"
        aria-label="Show keyboard shortcuts"
        title="Keyboard shortcuts (Shift + ?)"
      >
        <Keyboard className="w-5 h-5" aria-hidden="true" />
      </button>
    )
  }

  const shortcuts = [
    { key: 'Shift + ?', description: 'Show keyboard shortcuts' },
    { key: '/', description: 'Focus search' },
    { key: 'Esc', description: 'Close modal or menu' },
    { key: 'Tab', description: 'Navigate forward' },
    { key: 'Shift + Tab', description: 'Navigate backward' },
    { key: 'Enter', description: 'Activate button or link' },
    { key: 'Space', description: 'Scroll down or activate' },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 id="shortcuts-title" className="text-2xl font-bold flex items-center gap-3">
            <Keyboard className="w-6 h-6" aria-hidden="true" />
            Keyboard Shortcuts
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500"
            aria-label="Close keyboard shortcuts"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 font-semibold">Key</th>
                <th className="text-left py-2 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {shortcuts.map((shortcut, index) => (
                <tr key={index}>
                  <td className="py-3">
                    <kbd className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded font-mono text-sm border border-gray-300 dark:border-gray-600">
                      {shortcut.key}
                    </kbd>
                  </td>
                  <td className="py-3 text-gray-700 dark:text-gray-300">{shortcut.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
