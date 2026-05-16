import { useState } from 'react'
import type { Tab } from '../App'
import { Sun, Moon, Bell, Shield, FileDown, ChevronRight, Award, Flame, Calendar, Heart, ChevronLeft, RotateCcw } from 'lucide-react'

export default function Profil({ darkMode, setDarkMode, setTab, completedSteps, onReset }: {
  darkMode: boolean
  setDarkMode: (v: boolean) => void
  setTab: (t: Tab) => void
  completedSteps: number[]
  onReset: () => void
}) {
  const [notifs, setNotifs] = useState(true)
  const [confirmReset, setConfirmReset] = useState(false)

  const badges = [
    { icon: '📅', label: '7 jours d\'agenda', unlocked: completedSteps.includes(1) },
    { icon: '✅', label: 'Étape 1 complète', unlocked: completedSteps.includes(1) },
    { icon: '📝', label: 'Carnet activé', unlocked: completedSteps.includes(2) },
    { icon: '🧘', label: 'Première méditation', unlocked: false },
    { icon: '💪', label: '30 jours d\'exercice', unlocked: false },
    { icon: '🏆', label: '16 étapes complètes', unlocked: completedSteps.length >= 16 },
  ]

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-700 to-slate-800 dark:from-slate-800 dark:to-slate-900 px-5 pt-12 pb-8 text-white">
        <button onClick={() => setTab('dashboard')} className="flex items-center gap-1 text-slate-300 text-sm mb-4 hover:text-white transition-colors">
          <ChevronLeft size={16} /> Retour
        </button>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-2xl font-bold shadow-lg">
            M
          </div>
          <div>
            <h1 className="text-xl font-bold">Marie Dupont</h1>
            <p className="text-slate-300 text-sm">32 ans · TDAH type mixte</p>
            <p className="text-slate-400 text-xs mt-0.5">Membre depuis mars 2026</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { icon: <Flame size={16} />, label: 'Étapes faites', value: `${completedSteps.length} / 16` },
            { icon: <Calendar size={16} />, label: 'Étape actuelle', value: `N°${Math.min(completedSteps.length + 1, 16)} / 16` },
            { icon: <Award size={16} />, label: 'Badges', value: `${badges.filter(b => b.unlocked).length} / ${badges.length}` },
          ].map(stat => (
            <div key={stat.label} className="bg-white/10 rounded-xl p-3 text-center">
              <div className="flex justify-center mb-1 text-slate-300">{stat.icon}</div>
              <p className="text-sm font-bold">{stat.value}</p>
              <p className="text-[10px] text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">

        {/* Badges */}
        <div>
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">Badges & Récompenses</h2>
          <div className="grid grid-cols-3 gap-2">
            {badges.map(badge => (
              <div key={badge.label}
                className={`rounded-xl p-3 flex flex-col items-center gap-1 border text-center ${badge.unlocked ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 opacity-50'}`}>
                <span className={`text-2xl ${!badge.unlocked && 'grayscale'}`}>{badge.icon}</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-300 leading-tight">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Paramètres */}
        <div>
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Paramètres</h2>
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                {darkMode ? <Moon size={18} className="text-slate-500" /> : <Sun size={18} className="text-slate-500" />}
                <span className="text-sm text-slate-700 dark:text-slate-200">Mode sombre</span>
              </div>
              <button onClick={() => setDarkMode(!darkMode)}
                className={`relative w-11 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <Bell size={18} className="text-slate-500" />
                <span className="text-sm text-slate-700 dark:text-slate-200">Notifications</span>
              </div>
              <button onClick={() => setNotifs(!notifs)}
                className={`relative w-11 h-6 rounded-full transition-colors ${notifs ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${notifs ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <Shield size={18} className="text-slate-500" />
              <span className="text-sm text-slate-700 dark:text-slate-200 flex-1 text-left">Confidentialité & Données</span>
              <ChevronRight size={16} className="text-slate-400" />
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <FileDown size={18} className="text-slate-500" />
              <span className="text-sm text-slate-700 dark:text-slate-200 flex-1 text-left">Exporter mes données (PDF)</span>
              <ChevronRight size={16} className="text-slate-400" />
            </button>
            {confirmReset ? (
              <div className="px-4 py-3 bg-red-50 dark:bg-red-900/20">
                <p className="text-xs text-red-700 dark:text-red-300 mb-2">Réinitialiser toute la progression ? Cette action est irréversible.</p>
                <div className="flex gap-2">
                  <button onClick={() => { onReset(); setConfirmReset(false); setTab('dashboard') }} className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium py-2 rounded-lg transition-colors">Confirmer</button>
                  <button onClick={() => setConfirmReset(false)} className="flex-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium py-2 rounded-lg transition-colors">Annuler</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setConfirmReset(true)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                <RotateCcw size={18} className="text-red-400" />
                <span className="text-sm text-red-500 flex-1 text-left">Réinitialiser la progression</span>
              </button>
            )}
          </div>
        </div>

        {/* Urgences */}
        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Heart size={16} className="text-red-500" />
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Numéros d'urgence</h2>
          </div>
          {[
            { label: 'Prévention suicide (France)', number: '3114' },
            { label: 'Belgique', number: '0800 32 123' },
            { label: 'Canada', number: '1-833-456-4566' },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">{item.label}</span>
              <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">{item.number}</span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-400 dark:text-slate-600 text-center px-2 leading-relaxed">
          FocusFlow est un outil d'accompagnement basé sur des méthodes TCC validées. Il ne remplace pas un diagnostic ni un suivi thérapeutique.
        </p>
      </div>
    </div>
  )
}
