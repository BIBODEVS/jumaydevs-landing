import { useRef, useEffect } from 'react'
import { MathUtils, Vector3 } from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useCameraAnimation } from '../../hooks/useCameraAnimation'

// Animation path keyframes
const ANIMATION_PATH = {
  start: { x: 0, y: 8, z: 20, lookAtY: 3, lookAtZ: -15 },
  end: { x: 0, y: 3, z: -38, lookAtY: 2.5, lookAtZ: -45 }
}

// Easing function for smooth animation
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function CameraController() {
  const { camera } = useThree()
  const { animationPhase, setAnimationProgress, setShowForm, setAnimationPhase } = useCameraAnimation()
  
  const mousePosition = useRef({ x: 0, y: 0 })
  const cameraPos = useRef({ x: 0, y: 8, z: 20 })
  const departureOffset = useRef(new Vector3())
  const animationTime = useRef(0)
  const currentPhase = useRef(animationPhase)
  
  // Sync ref with state
  useEffect(() => {
    if (animationPhase === 'moving' && currentPhase.current !== 'moving') {
      const { start } = ANIMATION_PATH
      departureOffset.current.set(camera.position.x - start.x, camera.position.y - start.y, camera.position.z - start.z)
      animationTime.current = 0
    }
    if (animationPhase === 'returning' && currentPhase.current !== 'returning') {
      animationTime.current = 0
    }
    currentPhase.current = animationPhase
  }, [animationPhase, camera])

  // Set initial camera position
  useEffect(() => {
    camera.position.set(ANIMATION_PATH.start.x, ANIMATION_PATH.start.y, ANIMATION_PATH.start.z)
    camera.lookAt(0, ANIMATION_PATH.start.lookAtY, ANIMATION_PATH.start.lookAtZ)
  }, [camera])

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mousePosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Animate camera
  useFrame((state, delta) => {
    const phase = currentPhase.current

    if (phase === 'moving') {
      // Forward fly-through animation
      const animationDuration = 3.0 // seconds
      animationTime.current += delta
      
      const rawProgress = Math.min(animationTime.current / animationDuration, 1)
      const progress = easeInOutCubic(rawProgress)
      
      // Interpolate position along the path
      const { start, end } = ANIMATION_PATH
      
      // Add some cinematic movement - slight dip and rise
      const cinematicY = Math.sin(progress * Math.PI) * 1.5
      
      cameraPos.current.x = start.x + (end.x - start.x) * progress
      cameraPos.current.y = start.y + (end.y - start.y) * progress + cinematicY * (1 - progress)
      cameraPos.current.z = start.z + (end.z - start.z) * progress
      
      // Merge onto the street centerline before reaching the first lamps.
      const offsetWeight = 1 - MathUtils.smoothstep(rawProgress, 0, 0.45)
      cameraPos.current.x += departureOffset.current.x * offsetWeight
      cameraPos.current.y += departureOffset.current.y * offsetWeight
      cameraPos.current.z += departureOffset.current.z * offsetWeight

      // Update camera position
      state.camera.position.set(
        cameraPos.current.x,
        cameraPos.current.y,
        cameraPos.current.z
      )
      
      // Look ahead, gradually shifting focus
      const lookAtZ = start.lookAtZ + (end.lookAtZ - start.lookAtZ) * progress
      const lookAtY = start.lookAtY + (end.lookAtY - start.lookAtY) * progress
      state.camera.lookAt(0, lookAtY, lookAtZ)
      
      // Update progress for UI
      setAnimationProgress(progress)
      
      // Animation complete
      if (rawProgress >= 1) {
        setAnimationPhase('arrived')
        setShowForm(true)
      }
    } else if (phase === 'returning') {
      // Reverse animation - go back to start
      const animationDuration = 2.5 // slightly faster return
      animationTime.current += delta
      
      const rawProgress = Math.min(animationTime.current / animationDuration, 1)
      const progress = easeInOutCubic(rawProgress)
      
      // Interpolate from end back to start
      const { start, end } = ANIMATION_PATH
      
      // Reverse interpolation
      const reverseProgress = 1 - progress
      
      // Add some cinematic movement
      const cinematicY = Math.sin(reverseProgress * Math.PI) * 1.5
      
      cameraPos.current.x = start.x + (end.x - start.x) * reverseProgress
      cameraPos.current.y = start.y + (end.y - start.y) * reverseProgress + cinematicY * (1 - reverseProgress)
      cameraPos.current.z = start.z + (end.z - start.z) * reverseProgress
      
      // Update camera position
      state.camera.position.set(
        cameraPos.current.x,
        cameraPos.current.y,
        cameraPos.current.z
      )
      
      // Look position also reverses
      const lookAtZ = start.lookAtZ + (end.lookAtZ - start.lookAtZ) * reverseProgress
      const lookAtY = start.lookAtY + (end.lookAtY - start.lookAtY) * reverseProgress
      state.camera.lookAt(0, lookAtY, lookAtZ)
      
      // Update progress (decreasing from 1 to 0)
      setAnimationProgress(reverseProgress)
      
      // Animation complete - back to idle
      if (rawProgress >= 1) {
        setAnimationPhase('idle')
        setAnimationProgress(0)
      }
    } else if (phase === 'idle') {
      // Normal mouse-follow behavior
      const targetX = mousePosition.current.x * 5
      const targetY = 8 + mousePosition.current.y * 2
      
      // Smooth interpolation
      cameraPos.current.x += (targetX - cameraPos.current.x) * 0.02
      cameraPos.current.y += (targetY - cameraPos.current.y) * 0.02
      cameraPos.current.z = 20
      
      state.camera.position.x = cameraPos.current.x
      state.camera.position.y = cameraPos.current.y
      state.camera.position.z = cameraPos.current.z
      state.camera.lookAt(0, 3, -15)
    }
  })

  return null
}
