import { useState, useCallback, type ReactNode } from 'react'
import { CameraAnimationContext, type AnimationPhase } from './cameraAnimationTypes'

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
