import { useState } from 'react'
import { COMPLETED_STEPS } from '../constants'
import { Plus, X, Lock, Trash2, Search, BrainCircuit, ListChecks, StickyNote, ChevronDown, ChevronUp, Check, Mic, Zap } from 'lucide-react'

type NoteTag = 'idée' | 'important' | 'à faire' | 'référence'

interface Note {
  id: number
  text: string
  tag: NoteTag
  date: string
}

interface ListItem {
  id: number
  text: string
  done: boolean
}

interface CustomList {
  id: number
  name: string
  emoji: string
  items: ListItem[]
}

const TAG_COLORS: Record<NoteTag, string> = {
  'idée': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'important': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  'à faire': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'référence': 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
}

const INITIAL_NOTES: Note[] = [
  { id: 1, text: 'Appeler la mutuelle pour remboursement bilan neuropsycho', tag: 'important', date: 'Auj.' },
  { id: 2, text: 'Idée pour projet : créer système couleurs pour mes dossiers physiques', tag: 'idée', date: 'Auj.' },
  { id: 3, text: 'Dr. Moreau conseille de prendre médicament AVANT le café', tag: 'référence', date: 'Hier' },
  { id: 4, text: 'Revoir vidéo sur la technique du salami (étape 13)', tag: 'à faire', date: 'Jeu.' },
]

const INITIAL_LISTS: CustomList[] = [
  { id: 1, name: 'Courses', emoji: '🛒', items: [
    { id: 1, text: 'Saumon (oméga-3)', done: true },
    { id: 2, text: 'Noix et amandes', done: false },
    { id: 3, text: 'Œufs', done: false },
    { id: 4, text: 'Épinards', done: false },
  ]},
  { id: 2, name: 'Lectures à faire', emoji: '📚', items: [
    { id: 1, text: 'Finir "Surmonter le TDAH de l\'adulte"', done: false },
    { id: 2, text: 'Article Neuronotes sur hyperfocalisation', done: true },
  ]},
  { id: 3, name: 'Projets en attente', emoji: '🎯', items: [
    { id: 1, text: 'Organiser bureau (après désencombrement)', done: false },
    { id: 2, text: 'Mettre à jour CV', done: false },
  ]},
]

const ASSISTANT_UNLOCKED = COMPLETED_STEPS.includes(2)

// ─── NOTES RAPIDES ────────────────────────────────────────────────────────────
function NotesTab() {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES)
  const [input, setInput] = useState('')
  const [tag, setTag] = useState<NoteTag>('idée')
  const [search, setSearch] = useState('')
  const [dumpMode, setDumpMode] = useState(false)
  const [dumpText, setDumpText] = useState('')

  const add = () => {
    if (!input.trim()) return
    setNotes(prev => [{ id: Date.now(), text: input.trim(), tag, date: 'Auj.' }, ...prev])
    setInput('')
  }

  const filtered = notes.filter(n => n.text.toLowerCase().includes(search.toLowerCase()))

  if (dumpMode) return (
    <div className="px-4 py-4">
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <BrainCircuit size={18} className="text-amber-600 dark:text-amber-400" />
          <h2 className="text-sm font-semibold text-amber-800 dark:text-amber-300">Mode Cerveau Dump</h2>
        </div>
        <p className="text-xs text-amber-700 dark:text-amber-400">Vide tout ce qui te trotte dans la tête. Pas de jugement, pas d'ordre. Juste écrire.</p>
      </div>
      <textarea
        autoFocus
        value={dumpText}
        onChange={e => setDumpText(e.target.value)}
        placeholder="Commence à écrire tout ce qui te passe par la tête..."
        className="w-full h-64 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 outline-none focus:ring-2 focus:ring-amber-400 resize-none leading-relaxed"
      />
      <div className="mt-3 flex gap-2">
        <button onClick={() => {
          if (dumpText.trim()) {
            const lines = dumpText.split('\n').filter(l => l.trim())
            setNotes(prev => [...lines.map((l, i) => ({ id: Date.now() + i, text: l.trim(), tag: 'à faire' as NoteTag, date: 'Auj.' })), ...prev])
          }
          setDumpText('')
          setDumpMode(false)
        }} className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium py-3 rounded-xl transition-colors">
          Enregistrer & transformer en notes
        </button>
        <button onClick={() => { setDumpText(''); setDumpMode(false) }} className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm">
          Annuler
        </button>
      </div>
    </div>
  )

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Cerveau dump */}
      <button onClick={() => setDumpMode(true)} className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
        <BrainCircuit size={20} className="text-amber-600 dark:text-amber-400 shrink-0" />
        <div className="text-left">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Cerveau Dump</p>
          <p className="text-xs text-amber-600 dark:text-amber-500">Vider sa tête avant de commencer à travailler</p>
        </div>
      </button>

      {/* Quick add */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm space-y-3">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && add()}
            placeholder="Capture une pensée ou note rapide..."
            className="flex-1 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={add} className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors">
            <Plus size={18} />
          </button>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(Object.keys(TAG_COLORS) as NoteTag[]).map(t => (
            <button key={t} onClick={() => setTag(t)}
              className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${tag === t ? TAG_COLORS[t] + ' ring-1 ring-offset-1' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 border-transparent'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher une note..."
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-200 placeholder-slate-400"
        />
      </div>

      {/* Notes list */}
      <div className="space-y-2">
        {filtered.map(note => (
          <div key={note.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 shadow-sm flex gap-3 group">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{note.text}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${TAG_COLORS[note.tag]}`}>{note.tag}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">{note.date}</span>
              </div>
            </div>
            <button onClick={() => setNotes(prev => prev.filter(n => n.id !== note.id))}
              className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all self-start mt-0.5">
              <X size={16} />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-slate-400 dark:text-slate-600">
            <StickyNote size={32} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">{search ? 'Aucune note trouvée' : 'Aucune note encore — capture ta première pensée !'}</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── LISTES ────────────────────────────────────────────────────────────────
function ListesTab() {
  const [lists, setLists] = useState<CustomList[]>(INITIAL_LISTS)
  const [expanded, setExpanded] = useState<number>(1)
  const [newItem, setNewItem] = useState<Record<number, string>>({})
  const [showCreate, setShowCreate] = useState(false)
  const [newListName, setNewListName] = useState('')
  const [newListEmoji, setNewListEmoji] = useState('📋')

  const toggleItem = (listId: number, itemId: number) =>
    setLists(prev => prev.map(l => l.id !== listId ? l : {
      ...l, items: l.items.map(it => it.id !== itemId ? it : { ...it, done: !it.done })
    }))

  const addItem = (listId: number) => {
    const text = (newItem[listId] || '').trim()
    if (!text) return
    setLists(prev => prev.map(l => l.id !== listId ? l : {
      ...l, items: [...l.items, { id: Date.now(), text, done: false }]
    }))
    setNewItem(prev => ({ ...prev, [listId]: '' }))
  }

  const createList = () => {
    if (!newListName.trim()) return
    setLists(prev => [...prev, { id: Date.now(), name: newListName.trim(), emoji: newListEmoji, items: [] }])
    setNewListName('')
    setNewListEmoji('📋')
    setShowCreate(false)
  }

  return (
    <div className="px-4 py-4 space-y-3">
      {lists.map(list => {
        const done = list.items.filter(i => i.done).length
        return (
          <div key={list.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <button onClick={() => setExpanded(expanded === list.id ? 0 : list.id)}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <span className="text-xl">{list.emoji}</span>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{list.name}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{done}/{list.items.length} complétés</p>
              </div>
              {expanded === list.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </button>

            {expanded === list.id && (
              <div className="px-4 pb-4 space-y-2 border-t border-slate-100 dark:border-slate-700 pt-3">
                {list.items.map(item => (
                  <button key={item.id} onClick={() => toggleItem(list.id, item.id)}
                    className="w-full flex items-center gap-3 text-left group">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${item.done ? 'bg-green-500 border-green-500' : 'border-slate-300 dark:border-slate-600'}`}>
                      {item.done && <Check size={12} className="text-white" />}
                    </div>
                    <span className={`text-sm flex-1 ${item.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>{item.text}</span>
                  </button>
                ))}
                <div className="flex gap-2 mt-3">
                  <input
                    value={newItem[list.id] || ''}
                    onChange={e => setNewItem(prev => ({ ...prev, [list.id]: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && addItem(list.id)}
                    placeholder="Ajouter un élément..."
                    className="flex-1 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button onClick={() => addItem(list.id)} className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      })}

      {/* Create new list */}
      {showCreate ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-blue-200 dark:border-blue-800 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Nouvelle liste</h3>
          <div className="flex gap-2">
            <input value={newListEmoji} onChange={e => setNewListEmoji(e.target.value)} className="w-12 text-center text-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl p-2" maxLength={2} />
            <input value={newListName} onChange={e => setNewListName(e.target.value)} onKeyDown={e => e.key === 'Enter' && createList()} autoFocus placeholder="Nom de la liste..." className="flex-1 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex gap-2">
            <button onClick={createList} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-xl transition-colors">Créer</button>
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm">Annuler</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setShowCreate(true)} className="w-full flex items-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-colors">
          <Plus size={18} />
          <span className="text-sm">Créer une nouvelle liste</span>
        </button>
      )}
    </div>
  )
}

// ─── ASSISTANT PERSONNEL ──────────────────────────────────────────────────────
function AssistantTab() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Bonjour Marie ! Je suis ton assistant personnel. Je suis là pour t\'aider à capturer, organiser et retrouver tes informations importantes. Que puis-je faire pour toi ?' },
  ])
  const [input, setInput] = useState('')

  const RESPONSES: Record<string, string> = {
    défaut: 'Noté ! J\'ai ajouté ça à tes notes. Y a-t-il quelque chose d\'urgent à planifier ?',
    rdv: 'Je vois que tu mentionnes un rendez-vous. Veux-tu que je t\'aide à l\'ajouter dans l\'agenda avec un rappel ?',
    agenda: 'Pour l\'agenda, je te suggère d\'aller dans l\'onglet Agenda et d\'utiliser le bouton + pour ajouter rapidement.',
    oubli: 'Pas de souci, ça arrive ! L\'important c\'est de le noter maintenant. Je t\'aide à trouver où classer cette info.',
    aide: 'Je peux t\'aider à : capturer des infos importantes, organiser tes listes, préparer ta routine de planification, ou retrouver des notes passées.',
    routine: 'Pour ta routine de planification (Étape 3), voici les 3 moments clés : ① Matin : vérifier agenda + 3 priorités (5 min). ② Soir : vider carnet de notes + planifier demain (10 min). ③ Dimanche : bilan hebdo + planification semaine (20 min).',
    todo: 'Pour créer une to-do list efficace (Étape 3) : 1 seule liste de capture → décomposer en actions < 15 min → affecter une date → identifier les 3 priorités.',
  }

  const send = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setInput('')

    const lower = userMsg.toLowerCase()
    let response = RESPONSES.défaut
    if (lower.includes('rdv') || lower.includes('rendez')) response = RESPONSES.rdv
    else if (lower.includes('agenda')) response = RESPONSES.agenda
    else if (lower.includes('oubli')) response = RESPONSES.oubli
    else if (lower.includes('aide') || lower.includes('help')) response = RESPONSES.aide
    else if (lower.includes('routine')) response = RESPONSES.routine
    else if (lower.includes('todo') || lower.includes('liste') || lower.includes('tâche')) response = RESPONSES.todo

    setTimeout(() => setMessages(prev => [...prev, { from: 'ai', text: response }]), 600)
  }

  return (
    <div className="px-4 py-4 flex flex-col h-[calc(100vh-220px)]">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 mb-4 flex items-start gap-2">
        <Zap size={16} className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
        <p className="text-xs text-blue-700 dark:text-blue-300">Assistant personnel — disponible depuis l'Étape 2. Essaie : "aide", "routine", "todo"</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4 min-h-0">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'ai' && (
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shrink-0 mr-2 mt-auto">
                <BrainCircuit size={14} className="text-white" />
              </div>
            )}
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.from === 'user'
                ? 'bg-blue-600 text-white rounded-br-sm'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-sm shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 shrink-0">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Dis-moi quelque chose à noter..."
          className="flex-1 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={send} className="w-11 h-11 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors shrink-0">
          <Plus size={18} />
        </button>
      </div>
    </div>
  )
}

// ─── MAIN ──────────────────────────────────────────────────────────────────────
export default function Carnet() {
  const [tab, setTab] = useState<'notes' | 'listes' | 'assistant'>('notes')

  const tabs = [
    { id: 'notes' as const, label: 'Notes rapides', icon: <StickyNote size={15} /> },
    { id: 'listes' as const, label: 'Mes listes', icon: <ListChecks size={15} /> },
    { id: 'assistant' as const, label: 'Assistant', icon: <BrainCircuit size={15} />, locked: !ASSISTANT_UNLOCKED },
  ]

  return (
    <div>
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 pt-12 pb-0">
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-1">Carnet & Assistant</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Étape 2 · Décharger ta mémoire de travail</p>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => !t.locked && setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                  : t.locked
                  ? 'border-transparent text-slate-300 dark:text-slate-600 cursor-not-allowed'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {t.icon}
              {t.label}
              {t.locked && <Lock size={11} className="ml-0.5 opacity-60" />}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {tab === 'notes' && <NotesTab />}
      {tab === 'listes' && <ListesTab />}
      {tab === 'assistant' && (
        ASSISTANT_UNLOCKED
          ? <AssistantTab />
          : (
            <div className="px-4 py-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <Lock size={24} className="text-slate-400" />
              </div>
              <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200 mb-2">Assistant personnel verrouillé</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">Complète l'Étape 2 (Carnet et Assistant) pour débloquer ton assistant personnel.</p>
            </div>
          )
      )}
    </div>
  )
}
