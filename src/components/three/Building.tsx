import { useMemo } from 'react'
import { seededRandom } from '../../utils/seededRandom'

export interface BuildingProps {
  position: [number, number, number]
  height: number
  width: number
  depth: number
  color: string
}

export interface BuildingWithWindowsProps extends BuildingProps {
  seed: number
}

export function Building({ position, height, width, depth, color }: BuildingProps) {
  return (
    <mesh position={[position[0], position[1] + height / 2, position[2]]}>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.6}
        roughness={0.4}
      />
    </mesh>
  )
}

export function BuildingWithWindows({ position, height, width, depth, color, seed }: BuildingWithWindowsProps) {
  const windowLights = useMemo(() => {
    const lights: { pos: [number, number, number]; lit: boolean }[] = []
    const windowRows = Math.floor(height / 0.6)
    const windowCols = Math.floor(width / 0.5)
    let seedCounter = seed
    
    for (let row = 0; row < windowRows; row++) {
      for (let col = 0; col < windowCols; col++) {
        seedCounter++
        if (seededRandom(seedCounter) > 0.4) {
          const x = (col - windowCols / 2) * 0.5 + 0.25
          const y = row * 0.6 + 0.3
          lights.push({
            pos: [x, y, depth / 2 + 0.01],
            lit: seededRandom(seedCounter + 1000) > 0.3
          })
        }
      }
    }
    return lights
  }, [height, width, depth, seed])

  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      {windowLights.map((window, i) => (
        <mesh key={i} position={[window.pos[0], window.pos[1], window.pos[2]]}>
          <planeGeometry args={[0.3, 0.4]} />
          <meshBasicMaterial 
            color={window.lit ? '#ffd700' : '#1a1a2e'} 
            transparent
            opacity={window.lit ? 0.9 : 0.5}
          />
        </mesh>
      ))}
    </group>
  )
}
