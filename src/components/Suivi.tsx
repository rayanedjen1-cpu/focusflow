import { useState } from 'react'
import { TrendingUp, TrendingDown, Minus, BedDouble, Dumbbell, Brain, Heart } from 'lucide-react'

const moodData = [6, 7, 5, 8, 7, 9, 7]
const sleepData = [6.5, 7, 5.5, 8, 7, 7.5, 6]
const exerciseData = [1, 0, 1, 1, 0, 1, 1]
const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

const adhdItems = [
  { label: 'Difficultés à maintenir l\'attention', score: 3 },
  { label: 'Oublis fréquents', score: 4 },
  { label: 'Distractibilité', score: 4 },
  { label: 'Procrastination', score: 3 },
  { label: 'Impulsivité', score: 2 },
  { label: 'Agitation / hyperactivité', score: 2 },
]

function MiniBarChart({ data, max, color, label }: { data: number[]; max: number; color: string; label: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{label}</p>
      <div className="flex items-end gap-1 h-16">
        {data.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
            <div
              className={`w-full rounded-t-md ${color} transition-all`}
              style={{ height: `${(v / max) * 100}%` }}
            />
            <span className="text-[10px] text-slate-400 dark:text-slate-600">{days[i]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScoreBar({ score, max = 5 }: { score: number; max?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${score >= 4 ? 'bg-red-500' : score >= 3 ? 'bg-orange-400' : 'bg-green-400'}`}
          style={{ width: `${(score / max) * 100}%` }}
        />
      </div>
      <span className="text-xs font-medium text-slate-600 dark:text-slate-300 w-6 text-right">{score}/{max}</span>
    </div>
  )
}

export default function Suivi() {
  const [period, setPeriod] = useState<'week' | 'month'>('week')
  const avgMood = (moodData.reduce((a, b) => a + b, 0) / moodData.length).toFixed(1)
  const avgSleep = (sleepData.reduce((a, b) => a + b, 0) / sleepData.length).toFixed(1)
  const exerciseDays = exerciseData.filter(Boolean).length

  return (
    <div>
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Suivi & Progression</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Semaine du 10 au 16 mai</p>
          </div>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5">
            <button onClick={() => setPeriod('week')} className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${period === 'week' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm' : 'text-slate-500'}`}>7j</button>
            <button onClick={() => setPeriod('month')} className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${period === 'month' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm' : 'text-slate-500'}`}>30j</button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">

        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: <Heart size={16} className="text-rose-500" />, label: 'Humeur moy.', value: `${avgMood}/10`, trend: 'up' },
            { icon: <BedDouble size={16} className="text-violet-500" />, label: 'Sommeil moy.', value: `${avgSleep}h`, trend: 'same' },
            { icon: <Dumbbell size={16} className="text-emerald-500" />, label: 'Exercice', value: `${exerciseDays}/7j`, trend: 'up' },
          ].map(kpi => (
            <div key={kpi.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-center shadow-sm">
              <div className="flex items-center justify-center gap-1 mb-1">
                {kpi.icon}
                {kpi.trend === 'up' && <TrendingUp size={12} className="text-green-500" />}
                {kpi.trend === 'down' && <TrendingDown size={12} className="text-red-500" />}
                {kpi.trend === 'same' && <Minus size={12} className="text-slate-400" />}
              </div>
              <p className="text-base font-bold text-slate-800 dark:text-slate-100">{kpi.value}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm space-y-5">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Cette semaine</h2>
          <MiniBarChart data={moodData} max={10} color="bg-rose-400 dark:bg-rose-500" label="Humeur (0–10)" />
          <MiniBarChart data={sleepData} max={10} color="bg-violet-400 dark:bg-violet-500" label="Sommeil (heures)" />
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Exercice (jours actifs)</p>
            <div className="flex gap-1">
              {exerciseData.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div className={`w-full h-6 rounded-md ${v ? 'bg-emerald-400 dark:bg-emerald-500' : 'bg-slate-100 dark:bg-slate-700'}`} />
                  <span className="text-[10px] text-slate-400 dark:text-slate-600">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TDAH Symptoms */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Brain size={18} className="text-blue-600 dark:text-blue-400" />
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Symptômes TDAH</h2>
            <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">Score 0–5</span>
          </div>
          <div className="space-y-3">
            {adhdItems.map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-slate-600 dark:text-slate-300">{item.label}</p>
                </div>
                <ScoreBar score={item.score} />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Score total</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {adhdItems.reduce((a, b) => a + b.score, 0)}/{adhdItems.length * 5}
              </span>
            </div>
            <div className="mt-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-blue-500"
                style={{ width: `${(adhdItems.reduce((a, b) => a + b.score, 0) / (adhdItems.length * 5)) * 100}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Progression vs mois dernier : -12%</p>
          </div>
        </div>

        {/* Journal des succès */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
          <h2 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-3">Journal des succès</h2>
          <div className="space-y-2">
            {[
              { date: 'Aujourd\'hui', text: 'J\'ai terminé mon rapport malgré la fatigue !' },
              { date: 'Hier', text: 'Première session de yoga complète' },
              { date: 'Jeu. 14', text: 'Badge "7 jours d\'agenda" débloqué' },
              { date: 'Mer. 13', text: 'Réunion sans me lever une seule fois' },
            ].map((entry, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-amber-600 dark:text-amber-500 font-medium">{entry.date}</p>
                  <p className="text-xs text-amber-800 dark:text-amber-200">{entry.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
