import { useContext } from 'react'
import { CameraAnimationContext } from '../context/cameraAnimationTypes'

export function useCameraAnimation() {
  const context = useContext(CameraAnimationContext)
  if (!context) {
    throw new Error('useCameraAnimation must be used within CameraAnimationProvider')
  }
  return context
}
