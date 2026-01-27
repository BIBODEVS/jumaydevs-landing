import { useMemo } from 'react'

export function Street() {
  const streetLength = 50
  const streetWidth = 6

  // Create lane markings
  const laneMarkings = useMemo(() => {
    const markings: { position: [number, number, number] }[] = []
    for (let z = 5; z >= -45; z -= 4) {
      markings.push({ position: [0, 0.02, z] })
    }
    return markings
  }, [])

  // Create sidewalk segments
  const sidewalks = useMemo(() => {
    const segments: { position: [number, number, number]; side: 'left' | 'right' }[] = []
    for (let z = 5; z >= -45; z -= 5) {
      segments.push({ position: [-streetWidth / 2 - 0.75, 0.05, z], side: 'left' })
      segments.push({ position: [streetWidth / 2 + 0.75, 0.05, z], side: 'right' })
    }
    return segments
  }, [])

  return (
    <group>
      {/* Main road surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -20]}>
        <planeGeometry args={[streetWidth, streetLength]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>

      {/* Road edges / curbs */}
      <mesh position={[-streetWidth / 2 - 0.1, 0.05, -20]}>
        <boxGeometry args={[0.2, 0.1, streetLength]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[streetWidth / 2 + 0.1, 0.05, -20]}>
        <boxGeometry args={[0.2, 0.1, streetLength]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Sidewalks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-streetWidth / 2 - 0.75, 0.02, -20]}>
        <planeGeometry args={[1.5, streetLength]} />
        <meshStandardMaterial color="#252530" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[streetWidth / 2 + 0.75, 0.02, -20]}>
        <planeGeometry args={[1.5, streetLength]} />
        <meshStandardMaterial color="#252530" roughness={0.8} />
      </mesh>

      {/* Center lane dashed line */}
      {laneMarkings.map((marking, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={marking.position}>
          <planeGeometry args={[0.15, 2]} />
          <meshStandardMaterial color="#3a3a3a" emissive="#2a2a2a" emissiveIntensity={0.2} />
        </mesh>
      ))}

      {/* Street lights */}
      <StreetLight position={[-streetWidth / 2 - 1, 0, 0]} />
      <StreetLight position={[streetWidth / 2 + 1, 0, 0]} rotateY={Math.PI} />
      <StreetLight position={[-streetWidth / 2 - 1, 0, -15]} />
      <StreetLight position={[streetWidth / 2 + 1, 0, -15]} rotateY={Math.PI} />
      <StreetLight position={[-streetWidth / 2 - 1, 0, -30]} />
      <StreetLight position={[streetWidth / 2 + 1, 0, -30]} rotateY={Math.PI} />
    </group>
  )
}

function StreetLight({ position, rotateY = 0 }: { position: [number, number, number]; rotateY?: number }) {
  return (
    <group position={position} rotation={[0, rotateY, 0]}>
      {/* Pole */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 5, 8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Arm */}
      <mesh position={[0.5, 4.8, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.03, 0.03, 1.2, 8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Light fixture */}
      <mesh position={[0.9, 4.6, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.15]} />
        <meshStandardMaterial color="#2a2a3e" />
      </mesh>
      
      {/* Light glow */}
      <pointLight position={[0.9, 4.5, 0]} intensity={0.5} color="#ffaa44" distance={8} decay={2} />
      <mesh position={[0.9, 4.5, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffcc66" />
      </mesh>
    </group>
  )
}
