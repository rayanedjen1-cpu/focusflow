import { useState, useEffect } from 'react'

const STORAGE_KEY = 'focusflow_progress'

interface ProgressState {
  currentStep: number
  completedSteps: number[]
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>({ currentStep: 1, completedSteps: [] })

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setState(JSON.parse(saved))
    } catch {}
  }, [])

  const completeStep = (n: number) => {
    setState(prev => {
      const completedSteps = prev.completedSteps.includes(n)
        ? prev.completedSteps
        : [...prev.completedSteps, n].sort((a, b) => a - b)
      const currentStep = Math.min(Math.max(prev.currentStep, n + 1), 16)
      const next = { currentStep, completedSteps }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const resetProgress = () => {
    const next = { currentStep: 1, completedSteps: [] }
    setState(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  return {
    currentStep: state.currentStep,
    completedSteps: state.completedSteps,
    completeStep,
    resetProgress,
    isFirstLaunch: !localStorage.getItem(STORAGE_KEY),
  }
}
