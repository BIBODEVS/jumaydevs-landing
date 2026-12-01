import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, InstancedMesh, Object3D } from 'three'

export function Street() {
  const streetLength = 70
  const streetWidth = 6

  // Create lane markings
  const laneMarkings = useMemo(() => {
    const markings: { position: [number, number, number] }[] = []
    for (let z = 21; z >= -45; z -= 4) {
      markings.push({ position: [0, 0.02, z] })
    }
    return markings
  }, [])

  return (
    <group>
      {/* Main road surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -10]}>
        <planeGeometry args={[streetWidth, streetLength]} />
        <meshStandardMaterial color="#323e39" roughness={0.9} />
      </mesh>

      {/* Road edges / curbs */}
      <mesh position={[-streetWidth / 2 - 0.1, 0.05, -10]}>
        <boxGeometry args={[0.2, 0.1, streetLength]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[streetWidth / 2 + 0.1, 0.05, -10]}>
        <boxGeometry args={[0.2, 0.1, streetLength]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Sidewalks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-streetWidth / 2 - 0.75, 0.02, -10]}>
        <planeGeometry args={[1.5, streetLength]} />
        <meshStandardMaterial color="#58655b" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[streetWidth / 2 + 0.75, 0.02, -10]}>
        <planeGeometry args={[1.5, streetLength]} />
        <meshStandardMaterial color="#58655b" roughness={0.8} />
      </mesh>

      {/* Center lane dashed line */}
      {laneMarkings.map((marking, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={marking.position}>
          <planeGeometry args={[0.15, 2]} />
          <meshStandardMaterial color="#aaae92" emissive="#2a2a2a" emissiveIntensity={0.2} />
        </mesh>
      ))}

      <StreetTrees />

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
  const roadTarget = useMemo(() => {
    const target = new Object3D()
    target.position.set(2.1, 0, 0)
    return target
  }, [])

  return (
    <group position={position} rotation={[0, rotateY, 0]}>
      {/* Pole */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 5, 8]} />
        <meshStandardMaterial color="#67796c" metalness={0.35} roughness={0.55} />
      </mesh>
      
      {/* Arm */}
      <mesh position={[0.45, 4.8, 0]} rotation={[0, 0, Math.atan2(0.9, 0.4)]}>
        <cylinderGeometry args={[0.045, 0.045, Math.hypot(0.9, 0.4), 8]} />
        <meshStandardMaterial color="#67796c" metalness={0.35} roughness={0.55} />
      </mesh>
      
      {/* Light fixture */}
      <mesh position={[0.9, 4.6, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.15]} />
        <meshStandardMaterial color="#3d4c40" />
      </mesh>
      
      {/* Light glow */}
      <primitive object={roadTarget} />
      <spotLight position={[0.9, 4.5, 0]} target={roadTarget} intensity={240}
        color="#ffce8e" angle={0.72} penumbra={0.8} distance={10} decay={2} />
      <mesh position={[0.9, 4.5, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color="#ffcc66" />
      </mesh>
    </group>
  )
}

const TREE_DEPTHS = [4, -5, -11, -19, -25, -34, -39]
const TREE_COUNT = TREE_DEPTHS.length * 2
const LEAF_COLORS = ['#82aa76', '#73996c', '#91b783']

function StreetTrees() {
  const trunks = useRef<InstancedMesh>(null)
  const leaves = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    if (!trunks.current || !leaves.current) return
    const transform = new Object3D()
    const color = new Color()
    for (let i = 0; i < TREE_COUNT; i++) {
      const side = i % 2 === 0 ? -1 : 1
      const x = side * 3.8
      const z = TREE_DEPTHS[Math.floor(i / 2)] - (side > 0 ? 0.8 : 0)
      const size = 0.95 + (i % 3) * 0.1
      transform.position.set(x, size, z)
      transform.rotation.set(0, 0, 0)
      transform.scale.set(0.15, size * 2, 0.15)
      transform.updateMatrix()
      trunks.current.setMatrixAt(i, transform.matrix)
      for (let lobe = 0; lobe < 3; lobe++) {
        const offset = lobe - 1
        transform.position.set(x + offset * 0.41, (2.6 - Math.abs(offset) * 0.42) * size, z + offset * 0.22)
        transform.rotation.y = i + lobe
        transform.scale.set(0.74 * size, size, 0.78 * size)
        transform.updateMatrix()
        leaves.current.setMatrixAt(i * 3 + lobe, transform.matrix)
        leaves.current.setColorAt(i * 3 + lobe, color.set(LEAF_COLORS[(i + lobe) % 3]))
      }
    }
    for (const mesh of [trunks.current, leaves.current]) {
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
    }
    if (leaves.current.instanceColor) leaves.current.instanceColor.needsUpdate = true
  }, [])

  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, TREE_COUNT]}>
        <cylinderGeometry args={[0.7, 1, 1, 7]} />
        <meshStandardMaterial color="#958774" />
      </instancedMesh>
      <instancedMesh ref={leaves} args={[undefined, undefined, TREE_COUNT * 3]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading roughness={0.95} />
      </instancedMesh>
    </>
  )
}
