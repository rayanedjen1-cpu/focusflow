import { useState } from 'react'
import type { Tab } from '../App'
import {
  CheckCircle2, Lock, ChevronLeft, CalendarDays, BookOpen,
  ListTodo, Target, LayoutGrid, FolderOpen, FileText, BedDouble,
  Timer, Flame, Clock, Zap, Swords, Brain, Sparkles, Heart,
  ChevronRight, Check
} from 'lucide-react'

const STEPS = [
  {
    n: 1, title: 'AGENDA', icon: <CalendarDays size={18} />,
    subtitle: 'Introduction · Mise en route',
    topics: ['Introduction à l\'agenda numérique', 'Découverte et mise en route de l\'agenda', 'Principe : ce qui n\'est pas écrit n\'existe pas'],
    phase: 1,
    detail: {
      intro: 'L\'agenda est le premier outil fondamental de ta thérapie. Il devient ton cerveau externe, ton filet de sécurité contre les oublis.',
      sections: [
        { title: 'Introduction', content: 'L\'agenda unique et centralisé est le point de départ de tout le programme. Tous tes rendez-vous, tâches et événements au même endroit.' },
        { title: 'Mise en route', content: 'Paramètre tes vues (jour/semaine/mois), active les rappels intelligents, et synchronise sur tous tes appareils.' },
        { title: 'Règle d\'or', content: '"Ce qui n\'est pas écrit dans l\'agenda n\'existe pas." Note immédiatement, jamais de mémoire.' },
      ],
      exercises: ['Ouvrir l\'onglet Agenda et noter 3 événements réels', 'Configurer 1 rappel automatique', 'Défi : noter TOUS les événements pendant 7 jours'],
    }
  },
  {
    n: 2, title: 'CARNET ET ASSISTANT', icon: <BookOpen size={18} />,
    subtitle: 'Carnet de notes · Assistant personnel',
    topics: ['Découverte et mise en place du carnet de notes', 'Listes personnalisées', 'Assistant personnel'],
    phase: 1,
    detail: {
      intro: 'Le carnet de notes est ton deuxième outil clé : il décharge ta mémoire de travail saturée et capture chaque pensée importante avant qu\'elle disparaisse.',
      sections: [
        { title: 'Carnet de notes rapide', content: 'Capture instantanée d\'idées, tâches, informations. La règle : noter en moins de 10 secondes, sans chercher à organiser d\'abord.' },
        { title: 'Listes personnalisées', content: 'Crée tes listes essentielles : courses, projets, idées, références. Chaque liste a un objectif clair et unique.' },
        { title: 'Assistant personnel', content: 'L\'assistant personnel t\'aide à organiser, classer et retrouver tes informations. Il devient disponible après l\'activation du carnet.' },
        { title: 'Cerveau dump', content: 'Technique clé : avant une session de travail, vider toutes les pensées parasites dans le carnet pour libérer l\'attention.' },
      ],
      exercises: ['Créer 3 listes essentielles personnalisées', 'Faire 1 "cerveau dump" de 5 minutes', 'Capturer 100% des pensées distrayantes pendant 1 journée de travail'],
    }
  },
  {
    n: 3, title: 'PLANIFIER SES TÂCHES', icon: <ListTodo size={18} />,
    subtitle: 'To-do lists · Routine de planification',
    topics: ['Principe et mise en application des to-do lists', 'Routine de planification'],
    phase: 1,
    detail: {
      intro: 'La to-do list bien utilisée est un outil de libération mentale, pas une source de stress. Elle externalise ta mémoire de travail et structure ton action.',
      sections: [
        { title: 'Principes de la to-do list', content: '1 seule liste de capture → traitement quotidien → répartition par contexte (maison, travail, appels). Chaque tâche doit être une action concrète, pas un projet.' },
        { title: 'Décomposer les tâches', content: 'Une tâche TDAH-friendly : démarrage < 2 minutes, action unique et claire, résultat observable. Ex : "Appeler Dr. Martin" ✅ / "Gérer santé" ❌' },
        { title: 'Routine de planification quotidienne', content: 'Chaque soir (10 min) : vider la capture du jour → classer en tâches ou projets → affecter une date → identifier les 3 priorités de demain.' },
        { title: 'Routine hebdomadaire', content: 'Chaque dimanche (20 min) : revoir toutes les tâches en cours → archiver le fait → planifier la semaine → identifier les grandes priorités.' },
      ],
      exercises: ['Créer ta to-do list de capture et noter 10 tâches en attente', 'Faire ta première routine du soir (10 min)', 'Pratiquer la routine quotidienne 7 jours de suite'],
    }
  },
  {
    n: 4, title: 'SUIVRE SES PROGRÈS', icon: <Target size={18} />,
    subtitle: 'Outils d\'autocoaching · Routines',
    topics: ['Mise en place des outils d\'autocoaching', 'Instauration des routines'],
    phase: 1,
    detail: {
      intro: 'L\'autocoaching te permet de mesurer tes progrès de façon objective, sans jugement. Les routines ancrent les nouveaux comportements durablement.',
      sections: [
        { title: 'Outils d\'autocoaching', content: 'Journal de bord hebdomadaire : qu\'est-ce qui a marché ? qu\'est-ce qui a coincé ? 1 chose à améliorer cette semaine. Sans culpabilité, avec curiosité.' },
        { title: 'Échelles de suivi', content: 'Note chaque semaine (0-10) : concentration, organisation, gestion du temps, humeur générale. Observer les tendances, pas les chiffres absolus.' },
        { title: 'Instauration des routines', content: 'Structure de la journée type TDAH : routine matin (20 min) → sessions de travail avec pauses → routine soir (10 min). La régularité crée la sécurité.' },
        { title: 'Routine matin', content: 'Lever à heure fixe → vérifier agenda du jour → identifier 3 priorités → prendre médication si prescrite → démarrer par la tâche A la plus simple.' },
      ],
      exercises: ['Tenir le journal de bord 7 jours consécutifs', 'Créer ta routine matin et la pratiquer 1 semaine', 'Remplir le bilan hebdomadaire dans l\'onglet Suivi'],
    }
  },
  {
    n: 5, title: 'COMMENT PRIORISER', icon: <LayoutGrid size={18} />,
    subtitle: 'Priorisation · Matrice d\'Eisenhower',
    topics: ['Principes de priorisation des tâches', 'Matrice d\'Eisenhower'],
    phase: 2,
    detail: {
      intro: 'Sans priorisation, le TDAH traite tout comme urgent ou rien comme urgent. La méthode A-B-C et la matrice d\'Eisenhower remplacent l\'instinct par une règle claire.',
      sections: [
        { title: 'Système A-B-C', content: 'A (Rouge) = Urgent + Important → Aujourd\'hui. B (Orange) = Important non urgent → Cette semaine. C (Vert) = Ni urgent ni important → Quand possible.' },
        { title: 'Matrice d\'Eisenhower', content: '4 quadrants : Q1 Urgences (à faire), Q2 Planifié (à programmer), Q3 Déléguer (urgent mais pas important), Q4 Éliminer (ni l\'un ni l\'autre).' },
        { title: 'Règle des 3 tâches A', content: 'Maximum 3 tâches A par jour. Si tu en as plus de 3, certaines ne sont pas vraiment urgentes. Forcer ce choix protège contre la dispersion.' },
      ],
      exercises: ['Classer 20 tâches en A/B/C', 'Utiliser la matrice Eisenhower une fois par semaine', 'Respecter "max 3 tâches A" pendant 7 jours'],
    }
  },
  {
    n: 6, title: 'ORGANISATION MATÉRIELLE', icon: <FolderOpen size={18} />,
    subtitle: 'Boites de réception · Désencombrement · Rangement',
    topics: ['Boites de réception', 'Désencombrement', 'Rangement'],
    phase: 2,
    detail: { intro: '', sections: [], exercises: ['Créer 1 boite de réception physique', 'Désencombrer 1 tiroir', 'Définir une place fixe pour 10 objets critiques'] }
  },
  {
    n: 7, title: 'GÉRER LES DOCUMENTS', icon: <FileText size={18} />,
    subtitle: 'Stockage quotidien · Archivage annuel',
    topics: ['Stockage quotidien', 'Archivage annuel'],
    phase: 2,
    detail: { intro: '', sections: [], exercises: ['Créer un système de classement à 3 niveaux', 'Scanner 5 documents importants', 'Traiter la boite de réception cette semaine'] }
  },
  {
    n: 8, title: 'LE SOMMEIL', icon: <BedDouble size={18} />,
    subtitle: 'Auto-évaluation · Hygiène du sommeil',
    topics: ['Auto-évaluation du sommeil', 'Informations et conseils d\'hygiène de sommeil'],
    phase: 2,
    detail: { intro: '', sections: [], exercises: ['Tenir l\'agenda du sommeil 7 jours', 'Instaurer une routine coucher à heure fixe', 'Tester 1 audio d\'endormissement'] }
  },
  {
    n: 9, title: 'FRACTIONNEMENT DU TEMPS', icon: <Timer size={18} />,
    subtitle: 'Journal d\'activités · Pomodoro · Compte à rebours',
    topics: ['Journal d\'activités', 'Technique Pomodoro', 'Compte à rebours'],
    phase: 3,
    detail: { intro: '', sections: [], exercises: ['Chronomètrer 10 tâches quotidiennes', 'Faire 5 sessions Pomodoro', 'Tenir le journal d\'activités 3 jours'] }
  },
  {
    n: 10, title: 'MOTIVATION', icon: <Flame size={18} />,
    subtitle: 'Motivation à long terme · Challenge 30 jours',
    topics: ['Gestion de la motivation à long terme', 'Challenge des 30 jours'],
    phase: 3,
    detail: { intro: '', sections: [], exercises: ['Identifier tes 3 sources de motivation profondes', 'Lancer le challenge des 30 jours', 'Créer ton système de récompenses personnalisé'] }
  },
  {
    n: 11, title: 'GESTION DU TEMPS', icon: <Clock size={18} />,
    subtitle: 'Ponctualité · Hyperfocalisation · Optimisation',
    topics: ['Ponctualité', 'Hyperfocalisation', 'Optimisation du temps'],
    phase: 3,
    detail: { intro: '', sections: [], exercises: ['Appliquer le +30% sur tous les trajets 7 jours', 'Identifier tes sujets d\'hyperfocalisation', 'Audit de ta semaine (où va ton temps ?)'] }
  },
  {
    n: 12, title: 'COMPRENDRE LA PROCRASTINATION', icon: <Zap size={18} />,
    subtitle: 'Mécanismes · Plan anti-procrastination',
    topics: ['Mécanismes de la procrastination', 'Plan anti-procrastination'],
    phase: 3,
    detail: { intro: '', sections: [], exercises: ['Tenir le journal de procrastination 7 jours', 'Identifier tes 3 types de procrastination', 'Créer ton plan anti-procrastination personnalisé'] }
  },
  {
    n: 13, title: 'COMBATTRE LA PROCRASTINATION', icon: <Swords size={18} />,
    subtitle: 'Règle des 2/5 minutes · Technique du Salami',
    topics: ['Règle des 2/5 minutes', 'Technique du Salami'],
    phase: 4,
    detail: { intro: '', sections: [], exercises: ['Appliquer la règle des 2 minutes 10 fois', 'Découper 1 projet en tranches de salami', 'Tester 3 stratégies anti-procrastination différentes'] }
  },
  {
    n: 14, title: 'GÉRER SON IMPULSIVITÉ', icon: <Brain size={18} />,
    subtitle: 'Mécanismes · Tension · Crises',
    topics: ['Mécanismes de l\'impulsivité', 'Gestion de la tension', 'Gestion des crises'],
    phase: 4,
    detail: { intro: '', sections: [], exercises: ['Identifier tes déclencheurs d\'impulsivité', 'Pratiquer la pause de 10 secondes', 'Créer ton plan de gestion de crise'] }
  },
  {
    n: 15, title: 'BOOSTER LA MÉMOIRE', icon: <Sparkles size={18} />,
    subtitle: 'Mnémotechnique · Mindmaps · Référence',
    topics: ['Mnémotechnique', 'Mindmaps', 'Systèmes de référence'],
    phase: 4,
    detail: { intro: '', sections: [], exercises: ['Créer 3 checklists pour tes routines', 'Faire 1 mindmap d\'un projet actuel', 'Capturer 100% des infos importantes 7 jours'] }
  },
  {
    n: 16, title: 'HYGIÈNE DE VIE & BILAN', icon: <Heart size={18} />,
    subtitle: 'Alimentation · Activité physique · Après-programme',
    topics: ['Alimentation', 'Activité physique', 'Après-programme'],
    phase: 4,
    detail: { intro: '', sections: [], exercises: ['Compléter la fiche de prévention rechute', 'Définir tes 3 piliers de vie à long terme', 'Programmer ta première révision dans 1 mois'] }
  },
]

const PHASES = [
  { id: 1, label: 'Phase 1', title: 'Fondations & Outils', color: 'bg-blue-500', light: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-700 dark:text-blue-300', steps: [1,2,3,4] },
  { id: 2, label: 'Phase 2', title: 'Organisation', color: 'bg-emerald-500', light: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800', text: 'text-emerald-700 dark:text-emerald-300', steps: [5,6,7,8] },
  { id: 3, label: 'Phase 3', title: 'Temps & Motivation', color: 'bg-orange-500', light: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-700 dark:text-orange-300', steps: [9,10,11,12] },
  { id: 4, label: 'Phase 4', title: 'Action & Bilan', color: 'bg-violet-500', light: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-800', text: 'text-violet-700 dark:text-violet-300', steps: [13,14,15,16] },
]

function StepStatus(n: number, currentStep: number, completedSteps: number[]) {
  if (completedSteps.includes(n)) return 'done'
  if (n === currentStep) return 'current'
  if (n <= currentStep + 1) return 'unlocked'
  return 'locked'
}

function EtapeDetail({ step, onBack, onCompleteStep }: { step: typeof STEPS[0]; onBack: () => void; onCompleteStep?: (n: number) => void }) {
  const [done, setDone] = useState<boolean[]>(step.detail.exercises.map(() => false))
  const phase = PHASES.find(p => p.steps.includes(step.n))!

  return (
    <div>
      <div className={`px-5 pt-12 pb-6 text-white`} style={{ background: `linear-gradient(135deg, ${step.phase === 1 ? '#2563EB, #1d4ed8' : step.phase === 2 ? '#059669, #047857' : step.phase === 3 ? '#ea580c, #c2410c' : '#7c3aed, #6d28d9'})` }}>
        <button onClick={onBack} className="flex items-center gap-1 text-white/70 text-sm mb-4 hover:text-white transition-colors">
          <ChevronLeft size={16} /> Retour aux étapes
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            {step.icon}
          </div>
          <div>
            <p className="text-white/70 text-xs font-medium">Étape {step.n} · {phase.title}</p>
            <h1 className="text-xl font-bold">{step.title}</h1>
            <p className="text-white/80 text-sm">{step.subtitle}</p>
          </div>
        </div>
        {step.detail.intro && (
          <p className="mt-4 text-sm text-white/80 bg-white/10 rounded-xl p-3 leading-relaxed">{step.detail.intro}</p>
        )}
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Topics */}
        <div className="flex flex-wrap gap-2">
          {step.topics.map(topic => (
            <span key={topic} className={`text-xs font-medium px-3 py-1.5 rounded-full ${phase.light} ${phase.text}`}>
              {topic}
            </span>
          ))}
        </div>

        {/* Content sections */}
        {step.detail.sections.length > 0 && (
          <div className="space-y-3">
            {step.detail.sections.map((section, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
                <h3 className={`text-sm font-semibold mb-2 ${phase.text}`}>{section.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        )}

        {/* Exercises */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3 flex items-center gap-2">
            <span className={`w-5 h-5 rounded-full ${phase.color} text-white flex items-center justify-center`} style={{ fontSize: 10 }}>✓</span>
            Exercices pratiques
          </h2>
          <div className="space-y-3">
            {step.detail.exercises.map((ex, i) => (
              <button key={i} onClick={() => setDone(prev => prev.map((d, j) => j === i ? !d : d))}
                className="w-full flex items-start gap-3 text-left"
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${done[i] ? 'bg-green-500 border-green-500' : 'border-slate-300 dark:border-slate-600'}`}>
                  {done[i] && <Check size={12} className="text-white" />}
                </div>
                <span className={`text-sm leading-relaxed ${done[i] ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>{ex}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">{done.filter(Boolean).length}/{done.length} complétés</span>
            <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
              <div className={`h-1.5 rounded-full ${phase.color} transition-all`} style={{ width: `${(done.filter(Boolean).length / done.length) * 100}%` }} />
            </div>
          </div>
        </div>

        {done.every(Boolean) && onCompleteStep && (
          <button onClick={() => { onCompleteStep(step.n); onBack() }} className={`w-full text-white font-medium py-3 rounded-xl transition-colors ${phase.color} hover:opacity-90`}>
            Marquer l'étape {step.n} comme complète
          </button>
        )}
      </div>
    </div>
  )
}

export default function Etapes({ setTab, currentStep, completedSteps, onCompleteStep }: {
  setTab: (t: Tab) => void
  currentStep: number
  completedSteps: number[]
  onCompleteStep: (n: number) => void
}) {
  const [selected, setSelected] = useState<typeof STEPS[0] | null>(null)

  if (selected) return <EtapeDetail step={selected} onBack={() => setSelected(null)} onCompleteStep={onCompleteStep} />

  const completed = completedSteps.length
  const total = STEPS.length

  return (
    <div>
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Programme en 16 étapes</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Lopez & Roques · Étape {currentStep} en cours</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${(completed / total) * 100}%` }} />
          </div>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{completed}/{total}</span>
        </div>
      </div>

      <div className="px-4 py-4 space-y-6">
        {PHASES.map(phase => (
          <div key={phase.id}>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-3 ${phase.light} ${phase.text}`}>
              <div className={`w-2 h-2 rounded-full ${phase.color}`} />
              {phase.label} · {phase.title}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {phase.steps.map(n => {
                const step = STEPS[n - 1]
                const status = StepStatus(n, currentStep, completedSteps)
                return (
                  <button
                    key={n}
                    onClick={() => status !== 'locked' && setSelected(step)}
                    className={`relative flex flex-col gap-2 p-3.5 rounded-xl border text-left transition-all ${
                      status === 'locked'
                        ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-50 cursor-not-allowed'
                        : status === 'current'
                        ? `${phase.light} ${phase.border} shadow-sm`
                        : status === 'done'
                        ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        status === 'done' ? 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400'
                        : status === 'current' ? `${phase.light} ${phase.text}`
                        : status === 'locked' ? 'bg-slate-100 dark:bg-slate-700 text-slate-400'
                        : `${phase.light} ${phase.text}`
                      }`}>
                        {status === 'done' ? <CheckCircle2 size={16} />
                          : status === 'locked' ? <Lock size={14} />
                          : step.icon
                        }
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-600 font-mono">#{n}</span>
                    </div>
                    <div>
                      <p className={`text-xs font-bold leading-tight ${status === 'locked' ? 'text-slate-400 dark:text-slate-600' : 'text-slate-800 dark:text-slate-100'}`}>
                        {step.title}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{step.topics[0]}</p>
                    </div>
                    {status === 'current' && (
                      <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${phase.color} animate-pulse`} />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
