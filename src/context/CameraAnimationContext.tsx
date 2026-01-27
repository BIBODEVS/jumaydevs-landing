import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

type AnimationPhase = 'idle' | 'fading' | 'moving' | 'arrived' | 'returning'

interface CameraAnimationContextType {
  animationPhase: AnimationPhase
  animationProgress: number
  showForm: boolean
  startAnimation: () => void
  setAnimationProgress: (progress: number) => void
  setShowForm: (show: boolean) => void
  setAnimationPhase: (phase: AnimationPhase) => void
  startReturnAnimation: () => void
}

const CameraAnimationContext = createContext<CameraAnimationContextType | null>(null)

export function CameraAnimationProvider({ children }: { children: ReactNode }) {
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>('idle')
  const [animationProgress, setAnimationProgress] = useState(0)
  const [showForm, setShowForm] = useState(false)

  const startAnimation = useCallback(() => {
    setAnimationPhase('fading')
    setAnimationProgress(0)
    setShowForm(false)
  }, [])

  const startReturnAnimation = useCallback(() => {
    setShowForm(false)
    setAnimationPhase('returning')
    setAnimationProgress(1) // Start from end position
  }, [])

  return (
    <CameraAnimationContext.Provider
      value={{
        animationPhase,
        animationProgress,
        showForm,
        startAnimation,
        setAnimationProgress,
        setShowForm,
        setAnimationPhase,
        startReturnAnimation,
      }}
    >
      {children}
    </CameraAnimationContext.Provider>
  )
}

export function useCameraAnimation() {
  const context = useContext(CameraAnimationContext)
  if (!context) {
    throw new Error('useCameraAnimation must be used within CameraAnimationProvider')
  }
  return context
}
