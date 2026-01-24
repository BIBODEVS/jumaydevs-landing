import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

export function CameraController() {
  const { camera } = useThree()
  const mousePosition = useRef({ x: 0, y: 0 })
  const cameraPos = useRef({ x: 0, y: 8 })
  
  // Set initial camera position
  useEffect(() => {
    camera.position.set(0, 8, 20)
    camera.lookAt(0, 3, -15)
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

  // Animate camera based on mouse position
  useFrame((state) => {
    const targetX = mousePosition.current.x * 5
    const targetY = 8 + mousePosition.current.y * 2
    
    // Smooth interpolation
    cameraPos.current.x += (targetX - cameraPos.current.x) * 0.02
    cameraPos.current.y += (targetY - cameraPos.current.y) * 0.02
    
    state.camera.position.x = cameraPos.current.x
    state.camera.position.y = cameraPos.current.y
    state.camera.lookAt(0, 3, -15)
  })

  return null
}
