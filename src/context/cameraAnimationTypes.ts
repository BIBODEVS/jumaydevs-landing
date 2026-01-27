import { createContext } from 'react'

export type AnimationPhase = 'idle' | 'fading' | 'moving' | 'arrived' | 'returning'

export interface CameraAnimationContextType {
  animationPhase: AnimationPhase
  animationProgress: number
  showForm: boolean
  startAnimation: () => void
  setAnimationProgress: (progress: number) => void
  setShowForm: (show: boolean) => void
  setAnimationPhase: (phase: AnimationPhase) => void
  startReturnAnimation: () => void
}

export const CameraAnimationContext = createContext<CameraAnimationContextType | null>(null)
