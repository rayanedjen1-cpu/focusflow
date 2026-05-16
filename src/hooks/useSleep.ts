import { useState, useEffect, useCallback } from 'react'

const today = () => new Date().toISOString().split('T')[0]
const SLEEP_KEY = 'focusflow_sleep'

interface SleepData {
  date: string
  bedtime: string
  wakeTime: string
  sleepScore: number
  sleepHours: number
  mood: number | null
  energyLevel: number | null
  moodAnswered: boolean
}

function calcSleep(bedtime: string, wakeTime: string): { score: number; hours: number } {
  if (!bedtime || !wakeTime) return { score: 0, hours: 0 }
  const [bh, bm] = bedtime.split(':').map(Number)
  const [wh, wm] = wakeTime.split(':').map(Number)
  let wake = wh * 60 + wm
  let bed = bh * 60 + bm
  if (wake <= bed) wake += 24 * 60
  const hours = (wake - bed) / 60
  let score = 0
  if (hours < 5) score = 2
  else if (hours < 6) score = 4
  else if (hours < 7) score = 6
  else if (hours < 7.5) score = 7
  else if (hours <= 8.5) score = 9
  else if (hours <= 9.5) score = 8
  else score = 6
  return { score, hours: Math.round(hours * 10) / 10 }
}

function calcEnergy(sleepScore: number, mood: number): number {
  // mood 1-5 → 2-10, weighted 55% sleep / 45% mood
  const moodScore = mood * 2
  return Math.round(sleepScore * 0.55 + moodScore * 0.45)
}

function shouldShowMoodPrompt(wakeTime: string, answered: boolean): boolean {
  if (answered || !wakeTime) return false
  const [wh, wm] = wakeTime.split(':').map(Number)
  const now = new Date()
  const promptTime = new Date()
  promptTime.setHours(wh, wm + 30, 0, 0)
  const endTime = new Date(promptTime.getTime() + 2 * 60 * 60 * 1000) // 2h window
  return now >= promptTime && now < endTime
}

export function useSleep() {
  const loadToday = (): SleepData | null => {
    try {
      const raw = localStorage.getItem(SLEEP_KEY)
      if (!raw) return null
      const d: SleepData = JSON.parse(raw)
      return d.date === today() ? d : null
    } catch { return null }
  }

  const existing = loadToday()
  const [bedtime, setBedtime] = useState(existing?.bedtime ?? '')
  const [wakeTime, setWakeTime] = useState(existing?.wakeTime ?? '')
  const [sleepScore, setSleepScore] = useState(existing?.sleepScore ?? 0)
  const [sleepHours, setSleepHours] = useState(existing?.sleepHours ?? 0)
  const [mood, setMood] = useState<number | null>(existing?.mood ?? null)
  const [energyLevel, setEnergyLevel] = useState<number | null>(existing?.energyLevel ?? null)
  const [showMoodPrompt, setShowMoodPrompt] = useState(false)

  // Poll every minute to show mood prompt at the right time
  useEffect(() => {
    const check = () => {
      const d = loadToday()
      if (d && shouldShowMoodPrompt(d.wakeTime, d.moodAnswered)) {
        setShowMoodPrompt(true)
      }
    }
    check()
    const id = setInterval(check, 60_000)
    return () => clearInterval(id)
  }, [])

  const saveSleep = useCallback((bt: string, wt: string) => {
    const { score, hours } = calcSleep(bt, wt)
    setBedtime(bt)
    setWakeTime(wt)
    setSleepScore(score)
    setSleepHours(hours)
    const d: SleepData = {
      date: today(), bedtime: bt, wakeTime: wt,
      sleepScore: score, sleepHours: hours,
      mood: null, energyLevel: null, moodAnswered: false,
    }
    localStorage.setItem(SLEEP_KEY, JSON.stringify(d))
  }, [])

  const saveMood = useCallback((m: number) => {
    setMood(m)
    setShowMoodPrompt(false)
    const energy = calcEnergy(sleepScore, m)
    setEnergyLevel(energy)
    const d = loadToday()
    localStorage.setItem(SLEEP_KEY, JSON.stringify({
      ...(d ?? {}), mood: m, energyLevel: energy, moodAnswered: true,
    }))
  }, [sleepScore])

  return {
    bedtime, wakeTime, sleepScore, sleepHours,
    mood, energyLevel, showMoodPrompt,
    setShowMoodPrompt, saveSleep, saveMood,
  }
}
