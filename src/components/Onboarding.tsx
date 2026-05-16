import { useState } from 'react'
import { CalendarDays, BookOpen, ListTodo, BarChart2, ArrowRight, Check } from 'lucide-react'

const SLIDES = [
  {
    icon: <span className="text-5xl">👋</span>,
    title: 'Bienvenue dans FocusFlow',
    text: 'Un programme en 16 étapes pour surmonter le TDAH adulte, à ton rythme. Basé sur la méthode validée de Lopez & Roques.',
    color: 'from-blue-600 to-blue-700',
  },
  {
    icon: <span className="text-5xl">🗺️</span>,
    title: '16 étapes progressives',
    text: 'Chaque étape s\'appuie sur la précédente. Commence par l\'Agenda, puis le Carnet, la Planification… jusqu\'au Bilan final. Tu avances à ton rythme, sans pression.',
    color: 'from-violet-600 to-violet-700',
  },
  {
    icon: <CalendarDays size={48} className="text-white" />,
    title: 'Étape 1 : L\'Agenda',
    text: '"Ce qui n\'est pas écrit n\'existe pas." L\'agenda devient ton cerveau externe. Tous tes rendez-vous, tâches et rappels au même endroit.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: <BookOpen size={48} className="text-white" />,
    title: 'Étape 2 : Le Carnet',
    text: 'Vide ta tête dans le Carnet. Notes rapides, listes personnalisées, cerveau dump… Tu décharges ta mémoire de travail pour mieux te concentrer.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: <span className="text-5xl">🌙</span>,
    title: 'Ton énergie, chaque jour',
    text: 'Chaque matin, entre ton heure de coucher et de réveil. FocusFlow calcule ton niveau de sommeil et te demande ton humeur pour estimer ton énergie du jour.',
    color: 'from-violet-500 to-violet-600',
  },
  {
    icon: <Check size={48} className="text-white" />,
    title: 'C\'est parti !',
    text: 'Commence par l\'Étape 1 — l\'Agenda. Chaque étape prend environ 1 semaine. Bienveillance obligatoire : pas de jugement, juste de la curiosité.',
    color: 'from-green-500 to-green-600',
  },
]

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  const slide = SLIDES[step]
  const isLast = step === SLIDES.length - 1

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-t-3xl overflow-hidden shadow-2xl">
        {/* Color header */}
        <div className={`bg-gradient-to-br ${slide.color} px-6 pt-10 pb-8 flex flex-col items-center text-white text-center transition-all duration-300`}>
          <div className="mb-4">{slide.icon}</div>
          <h2 className="text-xl font-bold leading-tight">{slide.title}</h2>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-center">
            {slide.text}
          </p>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6 mb-6">
            {SLIDES.map((_, i) => (
              <button key={i} onClick={() => setStep(i)}
                className={`rounded-full transition-all ${i === step ? 'w-6 h-2 bg-blue-600' : 'w-2 h-2 bg-slate-300 dark:bg-slate-600'}`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {!isLast && (
              <button onClick={onDone}
                className="flex-1 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800">
                Passer
              </button>
            )}
            <button
              onClick={() => isLast ? onDone() : setStep(s => s + 1)}
              className="flex-1 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors"
            >
              {isLast ? 'Commencer' : 'Suivant'}
              {!isLast && <ArrowRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
