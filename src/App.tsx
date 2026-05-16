import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Etapes from './components/Etapes'
import Agenda from './components/Agenda'
import Carnet from './components/Carnet'
import Suivi from './components/Suivi'
import Profil from './components/Profil'
import BottomNav from './components/BottomNav'
import Notification from './components/Notification'
import './index.css'

export type Tab = 'dashboard' | 'etapes' | 'agenda' | 'carnet' | 'suivi' | 'profil'

// Marie est à l'étape 4, donc étapes 1-3 débloquées
export const CURRENT_STEP = 4
export const COMPLETED_STEPS = [1, 2, 3]

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [showNotif, setShowNotif] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowNotif(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-start justify-center">
      <div className="w-full max-w-md relative min-h-screen flex flex-col shadow-2xl bg-slate-50 dark:bg-slate-900">
        {showNotif && (
          <Notification onClose={() => setShowNotif(false)} />
        )}
        <div className="flex-1 overflow-y-auto pb-20">
          {activeTab === 'dashboard' && <Dashboard setTab={setActiveTab} darkMode={darkMode} setDarkMode={setDarkMode} />}
          {activeTab === 'etapes' && <Etapes setTab={setActiveTab} />}
          {activeTab === 'agenda' && <Agenda />}
          {activeTab === 'carnet' && <Carnet />}
          {activeTab === 'suivi' && <Suivi />}
          {activeTab === 'profil' && <Profil darkMode={darkMode} setDarkMode={setDarkMode} setTab={setActiveTab} />}
        </div>
        <BottomNav activeTab={activeTab} setTab={setActiveTab} />
      </div>
    </div>
  )
}
