import { useState } from 'react'
import { Plus, ChevronLeft, ChevronRight, X } from 'lucide-react'

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

type Priority = 'A' | 'B' | 'C'

interface Task {
  id: number
  label: string
  priority: Priority
  time: string
  day: number
  done: boolean
}

const initialTasks: Task[] = [
  { id: 1, label: 'Appeler Dr. Moreau', priority: 'A', time: '09:00', day: 0, done: false },
  { id: 2, label: 'Finir rapport Q1', priority: 'A', time: '10:00', day: 0, done: false },
  { id: 3, label: 'Réunion équipe', priority: 'B', time: '14:00', day: 0, done: false },
  { id: 4, label: 'Yoga / méditation', priority: 'C', time: '18:00', day: 0, done: true },
  { id: 5, label: 'Rendez-vous psychiatre', priority: 'A', time: '14:30', day: 3, done: false },
  { id: 6, label: 'Préparer présentation', priority: 'B', time: '09:00', day: 2, done: false },
]

const priorityConfig = {
  A: { label: 'Urgent', bg: 'bg-red-100 dark:bg-red-900/40', text: 'text-red-700 dark:text-red-300', border: 'border-red-300 dark:border-red-800', dot: 'bg-red-500' },
  B: { label: 'Important', bg: 'bg-orange-100 dark:bg-orange-900/40', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-300 dark:border-orange-800', dot: 'bg-orange-500' },
  C: { label: 'Optionnel', bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300', border: 'border-green-300 dark:border-green-800', dot: 'bg-green-500' },
}

export default function Agenda() {
  const [view, setView] = useState<'day' | 'week'>('day')
  const [selectedDay, setSelectedDay] = useState(0)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [showAdd, setShowAdd] = useState(false)
  const [newTask, setNewTask] = useState({ label: '', priority: 'A' as Priority, time: '09:00' })

  const dayTasks = tasks.filter(t => t.day === selectedDay).sort((a, b) => a.time.localeCompare(b.time))
  const weekDays = ['16', '17', '18', '19', '20', '21', '22']

  const addTask = () => {
    if (!newTask.label.trim()) return
    setTasks(prev => [...prev, { id: Date.now(), ...newTask, day: selectedDay, done: false }])
    setNewTask({ label: '', priority: 'A', time: '09:00' })
    setShowAdd(false)
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 pt-12 pb-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Agenda</h1>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5">
            <button onClick={() => setView('day')} className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${view === 'day' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>Jour</button>
            <button onClick={() => setView('week')} className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${view === 'week' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}>Semaine</button>
          </div>
        </div>

        {/* Week strip */}
        <div className="flex gap-1">
          {DAYS.map((d, i) => (
            <button
              key={i}
              onClick={() => setSelectedDay(i)}
              className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all ${
                selectedDay === i
                  ? 'bg-blue-600 text-white'
                  : tasks.some(t => t.day === i) ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <span className="text-[10px] font-medium">{d}</span>
              <span className="text-sm font-bold">{weekDays[i]}</span>
              {tasks.some(t => t.day === i) && (
                <div className={`w-1 h-1 rounded-full mt-0.5 ${selectedDay === i ? 'bg-blue-200' : 'bg-blue-400'}`} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 py-2 flex gap-3">
        {(['A', 'B', 'C'] as Priority[]).map(p => (
          <div key={p} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${priorityConfig[p].dot}`} />
            <span className="text-xs text-slate-500 dark:text-slate-400">{p} — {priorityConfig[p].label}</span>
          </div>
        ))}
      </div>

      {/* Tasks */}
      <div className="px-4 space-y-2 pb-4">
        {dayTasks.length === 0 && (
          <div className="text-center py-10 text-slate-400 dark:text-slate-600">
            <p className="text-sm">Aucune tâche ce jour</p>
            <p className="text-xs mt-1">Ajoute quelque chose !</p>
          </div>
        )}
        {dayTasks.map(task => {
          const cfg = priorityConfig[task.priority]
          return (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-3.5 rounded-xl border ${cfg.bg} ${cfg.border} ${task.done ? 'opacity-60' : ''}`}
            >
              <div className={`w-1.5 h-10 rounded-full ${cfg.dot} shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${task.done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>{task.label}</p>
                <p className={`text-xs ${cfg.text}`}>{task.time} · {cfg.label}</p>
              </div>
              <button
                onClick={() => setTasks(prev => prev.map(t => t.id === task.id ? { ...t, done: !t.done } : t))}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.done ? 'bg-green-500 border-green-500' : `border-slate-300 dark:border-slate-600`}`}
              >
                {task.done && <span className="text-white text-xs">✓</span>}
              </button>
            </div>
          )
        })}

        {/* Add task */}
        {showAdd ? (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Nouvelle tâche</span>
              <button onClick={() => setShowAdd(false)}><X size={16} className="text-slate-400" /></button>
            </div>
            <input
              autoFocus
              value={newTask.label}
              onChange={e => setNewTask(p => ({ ...p, label: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && addTask()}
              placeholder="Description de la tâche..."
              className="w-full text-sm border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              {(['A', 'B', 'C'] as Priority[]).map(p => (
                <button
                  key={p}
                  onClick={() => setNewTask(prev => ({ ...prev, priority: p }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors ${newTask.priority === p ? `${priorityConfig[p].bg} ${priorityConfig[p].text} ring-2 ring-offset-1` : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}
                >
                  {p} — {priorityConfig[p].label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="time"
                value={newTask.time}
                onChange={e => setNewTask(p => ({ ...p, time: e.target.value }))}
                className="flex-1 text-sm border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={addTask} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-xl transition-colors">
                Ajouter
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAdd(true)}
            className="w-full flex items-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-600 hover:border-blue-400 hover:text-blue-500 transition-colors"
          >
            <Plus size={18} />
            <span className="text-sm">Ajouter une tâche</span>
          </button>
        )}
      </div>
    </div>
  )
}
