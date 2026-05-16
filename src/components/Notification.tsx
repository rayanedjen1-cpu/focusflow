import { useEffect } from 'react'
import { X, Sparkles } from 'lucide-react'

export default function Notification({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-80 max-w-[calc(100%-2rem)] z-[100] animate-in slide-in-from-top-2 duration-300">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center shrink-0">
          <Sparkles size={18} className="text-blue-600 dark:text-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Hey Marie !</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">N'oublie pas de noter ton RDV de demain dans l'agenda</p>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0">
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
