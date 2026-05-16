import type { Tab } from '../App'
import { LayoutDashboard, ListChecks, CalendarDays, BookOpen, BarChart2 } from 'lucide-react'

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Accueil', icon: <LayoutDashboard size={22} /> },
  { id: 'etapes', label: 'Étapes', icon: <ListChecks size={22} /> },
  { id: 'agenda', label: 'Agenda', icon: <CalendarDays size={22} /> },
  { id: 'carnet', label: 'Carnet', icon: <BookOpen size={22} /> },
  { id: 'suivi', label: 'Suivi', icon: <BarChart2 size={22} /> },
]

export default function BottomNav({ activeTab, setTab }: { activeTab: Tab; setTab: (t: Tab) => void }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex z-50 shadow-lg">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setTab(tab.id)}
          className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-[11px] font-medium transition-colors ${
            activeTab === tab.id
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          <span className={`transition-transform ${activeTab === tab.id ? 'scale-110' : ''}`}>
            {tab.icon}
          </span>
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
