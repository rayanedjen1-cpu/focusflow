import { useState } from 'react'
import { Sun } from 'lucide-react'

const MOODS = [
  { value: 1, emoji: '😴', label: 'Épuisé' },
  { value: 2, emoji: '😕', label: 'Fatigué' },
  { value: 3, emoji: '😐', label: 'Correct' },
  { value: 4, emoji: '😊', label: 'En forme' },
  { value: 5, emoji: '🤩', label: 'Au top !' },
]

export default function MoodPrompt({ wakeTime, onSave }: { wakeTime: string; onSave: (mood: number) => void }) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="fixed inset-0 z-[150] flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
            <Sun size={20} className="text-amber-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Bonne matinée !</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Réveil à {wakeTime} · 30 min après</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 mb-5 mt-3">
          Comment tu te sens là, maintenant ?
        </p>

        <div className="flex justify-between gap-2 mb-6">
          {MOODS.map(m => (
            <button key={m.value} onClick={() => setSelected(m.value)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 transition-all ${
                selected === m.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 scale-105'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
              }`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{m.label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => selected !== null && onSave(selected)}
          disabled={selected === null}
          className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors ${
            selected !== null
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
          }`}
        >
          Enregistrer mon humeur
        </button>
      </div>
    </div>
  )
}
