export function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -10]}>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#0a0a15" metalness={0.8} roughness={0.6} />
    </mesh>
  )
}
