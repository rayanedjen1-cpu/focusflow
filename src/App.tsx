import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Etapes from './components/Etapes'
import Agenda from './components/Agenda'
import Carnet from './components/Carnet'
import Suivi from './components/Suivi'
import Profil from './components/Profil'
import BottomNav from './components/BottomNav'
import Notification from './components/Notification'
import Onboarding from './components/Onboarding'
import MoodPrompt from './components/MoodPrompt'
import { useProgress } from './hooks/useProgress'
import { useSleep } from './hooks/useSleep'
import './index.css'

export type Tab = 'dashboard' | 'etapes' | 'agenda' | 'carnet' | 'suivi' | 'profil'

const ONBOARDING_KEY = 'focusflow_onboarding_done'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [showNotif, setShowNotif] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)

  const progress = useProgress()
  const sleep = useSleep()

  // Show onboarding on first launch
  useEffect(() => {
    if (!localStorage.getItem(ONBOARDING_KEY)) {
      setShowOnboarding(true)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localStorage.getItem(ONBOARDING_KEY)) setShowNotif(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const handleOnboardingDone = () => {
    localStorage.setItem(ONBOARDING_KEY, '1')
    setShowOnboarding(false)
    setTimeout(() => setShowNotif(true), 2000)
  }

  const assistantUnlocked = progress.completedSteps.includes(2)

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-start justify-center">
      <div className="w-full max-w-md relative min-h-screen flex flex-col shadow-2xl bg-slate-50 dark:bg-slate-900">

        {showOnboarding && <Onboarding onDone={handleOnboardingDone} />}

        {sleep.showMoodPrompt && (
          <MoodPrompt
            wakeTime={sleep.wakeTime}
            onSave={(m) => sleep.saveMood(m)}
          />
        )}

        {showNotif && !showOnboarding && (
          <Notification onClose={() => setShowNotif(false)} />
        )}

        <div className="flex-1 overflow-y-auto pb-20">
          {activeTab === 'dashboard' && (
            <Dashboard
              setTab={setActiveTab}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              currentStep={progress.currentStep}
              completedSteps={progress.completedSteps}
              sleep={sleep}
            />
          )}
          {activeTab === 'etapes' && (
            <Etapes
              setTab={setActiveTab}
              currentStep={progress.currentStep}
              completedSteps={progress.completedSteps}
              onCompleteStep={progress.completeStep}
            />
          )}
          {activeTab === 'agenda' && <Agenda />}
          {activeTab === 'carnet' && <Carnet assistantUnlocked={assistantUnlocked} />}
          {activeTab === 'suivi' && <Suivi completedSteps={progress.completedSteps} sleep={sleep} />}
          {activeTab === 'profil' && (
            <Profil
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              setTab={setActiveTab}
              completedSteps={progress.completedSteps}
              onReset={progress.resetProgress}
            />
          )}
        </div>
        <BottomNav activeTab={activeTab} setTab={setActiveTab} />
      </div>
    </div>
  )
}
