import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { seededRandom } from '../../utils/seededRandom'

const STAR_COUNT = 1000

export function Stars() {
  const starsRef = useRef<THREE.Points>(null)
  
  const positions = useMemo(() => {
    const pos = new Float32Array(STAR_COUNT * 3)
    for (let i = 0; i < STAR_COUNT; i++) {
      pos[i * 3] = (seededRandom(i * 3) - 0.5) * 100
      pos[i * 3 + 1] = 20 + seededRandom(i * 3 + 1) * 30
      pos[i * 3 + 2] = -50 + seededRandom(i * 3 + 2) * 40
    }
    return pos
  }, [])

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.1} transparent opacity={0.8} />
    </points>
  )
}
