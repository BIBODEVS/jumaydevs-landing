import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, MeshBasicMaterial } from 'three'

interface HouseProps {
  position?: [number, number, number]
}

export function House({ position = [0, 0, -45] }: HouseProps) {
  const doorLightRef = useRef<Mesh>(null)

  // Animate door light glow
  useFrame(({ clock }) => {
    if (doorLightRef.current) {
      const intensity = 0.5 + Math.sin(clock.elapsedTime * 2) * 0.2
      const material = doorLightRef.current.material as MeshBasicMaterial
      material.opacity = intensity
    }
  })

  return (
    <group position={position}>
      {/* Main building */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[8, 8, 6]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.7} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 8.5, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[6, 2, 4]} />
        <meshStandardMaterial color="#16213e" roughness={0.8} />
      </mesh>

      {/* Front entrance frame */}
      <mesh position={[0, 2.5, 3.01]}>
        <boxGeometry args={[3, 5, 0.2]} />
        <meshStandardMaterial color="#0f3460" roughness={0.6} />
      </mesh>

      {/* Door */}
      <mesh position={[0, 2, 3.15]}>
        <boxGeometry args={[1.8, 3.5, 0.1]} />
        <meshStandardMaterial color="#2d1b4e" roughness={0.5} />
      </mesh>

      {/* Door handle */}
      <mesh position={[0.6, 2, 3.25]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#b8860b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Door light glow effect */}
      <mesh ref={doorLightRef} position={[0, 2, 3.3]}>
        <planeGeometry args={[2.5, 4.5]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.3} />
      </mesh>

      {/* Entrance light above door */}
      <pointLight position={[0, 4.5, 3.5]} intensity={1} color="#6366f1" distance={10} decay={2} />
      <mesh position={[0, 4.8, 3.2]}>
        <boxGeometry args={[0.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[0, 4.6, 3.35]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial color="#8b5cf6" />
      </mesh>

      {/* Windows - left side */}
      <Window position={[-2.5, 5, 3.01]} />
      <Window position={[-2.5, 2.5, 3.01]} />

      {/* Windows - right side */}
      <Window position={[2.5, 5, 3.01]} />
      <Window position={[2.5, 2.5, 3.01]} />

      {/* Second floor center window */}
      <Window position={[0, 6, 3.01]} size={[1.5, 1.2]} />

      {/* Side windows */}
      <Window position={[-4.01, 5, 0]} rotation={[0, -Math.PI / 2, 0]} />
      <Window position={[4.01, 5, 0]} rotation={[0, Math.PI / 2, 0]} />

      {/* Steps */}
      <mesh position={[0, 0.15, 4]}>
        <boxGeometry args={[3, 0.3, 2]} />
        <meshStandardMaterial color="#252550" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.45, 4.5]}>
        <boxGeometry args={[2.5, 0.3, 1]} />
        <meshStandardMaterial color="#252550" roughness={0.8} />
      </mesh>

      {/* Welcome mat area glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 5]}>
        <planeGeometry args={[2, 1.5]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.15} />
      </mesh>

      {/* Ambient glow from entrance */}
      <pointLight position={[0, 2, 5]} intensity={0.8} color="#4f46e5" distance={8} decay={2} />
    </group>
  )
}

interface WindowProps {
  position: [number, number, number]
  rotation?: [number, number, number]
  size?: [number, number]
}

function Window({ position, rotation = [0, 0, 0], size = [1, 1.5] }: WindowProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* Window frame */}
      <mesh>
        <boxGeometry args={[size[0] + 0.2, size[1] + 0.2, 0.1]} />
        <meshStandardMaterial color="#0f3460" />
      </mesh>
      
      {/* Window glass with glow */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={size} />
        <meshBasicMaterial color="#2a1a4e" transparent opacity={0.8} />
      </mesh>
      
      {/* Window inner light */}
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[size[0] - 0.2, size[1] - 0.2]} />
        <meshBasicMaterial color="#4f46e5" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}
