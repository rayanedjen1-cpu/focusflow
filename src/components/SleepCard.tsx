import { useState } from 'react'
import { BedDouble, AlarmClock, Moon, Sun, ChevronRight } from 'lucide-react'

interface Props {
  bedtime: string
  wakeTime: string
  sleepScore: number
  sleepHours: number
  mood: number | null
  energyLevel: number | null
  onSave: (bedtime: string, wakeTime: string) => void
}

const MOOD_EMOJI = ['', '😴', '😕', '😐', '😊', '🤩']

function sleepLabel(score: number) {
  if (score === 0) return { text: '–', color: 'text-slate-400' }
  if (score <= 3) return { text: 'Insuffisant', color: 'text-red-500' }
  if (score <= 5) return { text: 'Léger', color: 'text-orange-500' }
  if (score <= 7) return { text: 'Correct', color: 'text-yellow-600' }
  if (score <= 8) return { text: 'Bon', color: 'text-green-500' }
  return { text: 'Excellent', color: 'text-emerald-500' }
}

export default function SleepCard({ bedtime, wakeTime, sleepScore, sleepHours, mood, energyLevel, onSave }: Props) {
  const [bt, setBt] = useState(bedtime)
  const [wt, setWt] = useState(wakeTime)
  const [open, setOpen] = useState(!bedtime)
  const label = sleepLabel(sleepScore)

  const handleSave = () => {
    if (!bt || !wt) return
    onSave(bt, wt)
    setOpen(false)
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
      {/* Header */}
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center shrink-0">
          <Moon size={18} className="text-violet-600 dark:text-violet-400" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Sommeil</p>
          {sleepScore > 0
            ? <p className={`text-xs font-medium ${label.color}`}>{sleepHours}h · {label.text}</p>
            : <p className="text-xs text-slate-400">Définis tes heures</p>
          }
        </div>
        {/* Mini scores */}
        {sleepScore > 0 && (
          <div className="flex items-center gap-3 mr-2">
            <div className="text-center">
              <div className="text-xs font-bold text-violet-600 dark:text-violet-400">{sleepScore}/10</div>
              <div className="text-[10px] text-slate-400">sommeil</div>
            </div>
            {energyLevel !== null && (
              <div className="text-center">
                <div className="text-xs font-bold text-amber-500">{energyLevel}/10</div>
                <div className="text-[10px] text-slate-400">énergie</div>
              </div>
            )}
          </div>
        )}
        <ChevronRight size={16} className={`text-slate-400 transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>

      {/* Expanded content */}
      {open && (
        <div className="px-4 pb-4 border-t border-slate-100 dark:border-slate-700 pt-3 space-y-4">
          {/* Time inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                <BedDouble size={13} /> Coucher
              </label>
              <input type="time" value={bt} onChange={e => setBt(e.target.value)}
                className="w-full text-sm font-medium border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2.5 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                <AlarmClock size={13} /> Réveil
              </label>
              <input type="time" value={wt} onChange={e => setWt(e.target.value)}
                className="w-full text-sm font-medium border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2.5 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <button onClick={handleSave} disabled={!bt || !wt}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors ${bt && wt ? 'bg-violet-600 hover:bg-violet-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 cursor-not-allowed'}`}
          >
            Calculer mon niveau de sommeil
          </button>

          {/* Results */}
          {sleepScore > 0 && (
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-800 p-3 text-center">
                <Moon size={16} className="text-violet-500 mx-auto mb-1" />
                <p className="text-sm font-bold text-violet-700 dark:text-violet-300">{sleepHours}h</p>
                <p className="text-[10px] text-slate-400">durée</p>
              </div>
              <div className={`rounded-xl border p-3 text-center ${label.color.includes('emerald') || label.color.includes('green') ? 'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800' : 'bg-slate-50 dark:bg-slate-700/40 border-slate-200 dark:border-slate-700'}`}>
                <Sun size={16} className={`${label.color} mx-auto mb-1`} />
                <p className={`text-sm font-bold ${label.color}`}>{sleepScore}/10</p>
                <p className="text-[10px] text-slate-400">{label.text}</p>
              </div>
              <div className={`rounded-xl border p-3 text-center ${energyLevel !== null ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800' : 'bg-slate-50 dark:bg-slate-700/40 border-slate-200 dark:border-slate-700'}`}>
                <span className="text-base block mb-0.5">{mood ? MOOD_EMOJI[mood] : '❓'}</span>
                <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                  {energyLevel !== null ? `${energyLevel}/10` : '–'}
                </p>
                <p className="text-[10px] text-slate-400">énergie</p>
              </div>
            </div>
          )}

          {sleepScore > 0 && mood === null && (
            <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
              30 min après ton réveil, FocusFlow te demandera ton humeur pour calculer ton énergie du jour.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
