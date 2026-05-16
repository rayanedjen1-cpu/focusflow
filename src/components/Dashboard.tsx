import { useState, useEffect, useRef } from 'react'
import type { Tab } from '../App'
import { Sun, Moon, Flame, Coffee, Dumbbell, BedDouble, CheckCircle2, Circle, ChevronRight, Trophy, Timer, Zap, User, BookOpen } from 'lucide-react'

const tasks = [
  { id: 1, label: 'Appeler le médecin pour RDV', priority: 'A', done: false },
  { id: 2, label: 'Finir rapport trimestriel', priority: 'A', done: false },
  { id: 3, label: 'Préparer liste courses', priority: 'B', done: true },
]

const priorityColor = {
  A: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
  B: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
  C: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
}
const priorityLabel = { A: 'Urgent', B: 'Important', C: 'Optionnel' }

export default function Dashboard({ setTab, darkMode, setDarkMode }: {
  setTab: (t: Tab) => void
  darkMode: boolean
  setDarkMode: (v: boolean) => void
}) {
  const [checked, setChecked] = useState<Record<number, boolean>>({ 3: true })
  const [motivation, setMotivation] = useState(7)
  const [pomodoroActive, setPomodoroActive] = useState(false)
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (pomodoroActive) {
      timerRef.current = setInterval(() => {
        setPomodoroTime(t => {
          if (t <= 1) { setPomodoroActive(false); return 25 * 60 }
          return t - 1
        })
      }, 1000)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [pomodoroActive])

  const toggle = (id: number) => setChecked(prev => ({ ...prev, [id]: !prev[id] }))

  const mins = String(Math.floor(pomodoroTime / 60)).padStart(2, '0')
  const secs = String(pomodoroTime % 60).padStart(2, '0')
  const progress = 1 - pomodoroTime / (25 * 60)

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 dark:from-blue-800 dark:to-blue-900 px-5 pt-12 pb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-200 text-sm">Vendredi 16 mai 2026</p>
            <h1 className="text-2xl font-bold mt-0.5">Bonjour Marie !</h1>
            <p className="text-blue-200 text-sm mt-1">Étape 4 en cours — continue comme ça</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setTab('profil')}
              className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
              <User size={18} />
            </button>
          </div>
        </div>

        {/* Motivation bar */}
        <div className="mt-5 bg-white/15 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Niveau d'énergie aujourd'hui</span>
            <span className="text-lg font-bold">{motivation}/10</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 10 }, (_, i) => (
              <button key={i} onClick={() => setMotivation(i + 1)}
                className={`h-2 flex-1 rounded-full transition-all ${i < motivation ? 'bg-white' : 'bg-white/30'}`} />
            ))}
          </div>
          <p className="text-xs text-blue-100 mt-2">
            {motivation >= 7 ? 'Super énergie ! Attaque les tâches A.' : motivation >= 4 ? 'Énergie modérée. Commence par une petite tâche.' : 'Journée difficile ? 1 seule tâche suffit.'}
          </p>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">

        {/* Badge */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
            <Trophy size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Badge débloqué !</p>
            <p className="text-xs text-amber-600 dark:text-amber-400">7 jours d'agenda consécutifs — bravo !</p>
          </div>
          <Zap size={16} className="text-amber-500 shrink-0" />
        </div>

        {/* Top 3 priorités */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Flame size={18} className="text-red-500" />
              3 priorités du jour
            </h2>
            <button onClick={() => setTab('agenda')} className="text-blue-600 dark:text-blue-400 text-xs font-medium flex items-center gap-0.5">
              Agenda <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-2">
            {tasks.map(task => (
              <button key={task.id} onClick={() => toggle(task.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                  checked[task.id]
                    ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-60'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'
                }`}>
                {checked[task.id]
                  ? <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                  : <Circle size={20} className="text-slate-300 dark:text-slate-600 shrink-0" />
                }
                <span className={`flex-1 text-sm ${checked[task.id] ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                  {task.label}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${priorityColor[task.priority as keyof typeof priorityColor]}`}>
                  {priorityLabel[task.priority as keyof typeof priorityLabel]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Accès rapide Carnet */}
        <button onClick={() => setTab('carnet')} className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
          <BookOpen size={20} className="text-blue-600 dark:text-blue-400 shrink-0" />
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">Carnet & Assistant</p>
            <p className="text-xs text-blue-600 dark:text-blue-400">Notes rapides · Listes · Assistant IA</p>
          </div>
          <ChevronRight size={16} className="text-blue-400 shrink-0" />
        </button>

        {/* Pomodoro */}
        <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Timer size={18} className="text-violet-600 dark:text-violet-400" />
              <span className="text-sm font-semibold text-violet-800 dark:text-violet-300">Minuteur focus</span>
            </div>
            <span className="text-xl font-mono font-bold text-violet-700 dark:text-violet-300">{mins}:{secs}</span>
          </div>
          {/* Progress arc */}
          <div className="w-full bg-violet-200 dark:bg-violet-800 rounded-full h-1.5 mb-3">
            <div className="bg-violet-500 h-1.5 rounded-full transition-all" style={{ width: `${progress * 100}%` }} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setPomodoroActive(!pomodoroActive)}
              className="flex-1 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium py-2 rounded-xl transition-colors">
              {pomodoroActive ? 'Pause' : 'Démarrer'}
            </button>
            <button onClick={() => { setPomodoroActive(false); setPomodoroTime(25 * 60) }}
              className="px-4 py-2 rounded-xl bg-violet-100 dark:bg-violet-800 text-violet-700 dark:text-violet-200 text-sm font-medium">
              Reset
            </button>
          </div>
        </div>

        {/* Hygiène de vie */}
        <div>
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-3">Hygiène de vie</h2>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: <BedDouble size={18} />, label: 'Sommeil', value: '7h30', ok: true },
              { icon: <Coffee size={18} />, label: 'Repas', value: '2/3', ok: false },
              { icon: <Dumbbell size={18} />, label: 'Exercice', value: '20 min', ok: true },
            ].map(item => (
              <div key={item.label} className={`rounded-xl p-3 flex flex-col items-center gap-1 border ${item.ok ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'}`}>
                <span className={item.ok ? 'text-green-600 dark:text-green-400' : 'text-orange-500 dark:text-orange-400'}>{item.icon}</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progression + RDV */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setTab('etapes')} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm text-left">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Programme</p>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full border-4 border-blue-500 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 shrink-0">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">4/16</span>
              </div>
              <div className="flex-1">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '25%' }} />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Étape 4 en cours</p>
              </div>
            </div>
          </button>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Prochain RDV</p>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex flex-col items-center justify-center shrink-0">
                <span className="text-[9px] text-blue-600 dark:text-blue-400 font-medium">MAI</span>
                <span className="text-base font-bold text-blue-700 dark:text-blue-300 leading-tight">19</span>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200">Dr. Moreau</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">14h30 · Dans 3j</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
