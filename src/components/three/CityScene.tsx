import { CameraController } from './CameraController'
import { Stars } from './Stars'
import { Ground } from './Ground'
import { CityBuildings } from './CityBuildings'
import { Street } from './Street'
import { House } from './House'

export function CityScene() {
  return (
    <>
      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 20, 60]} />
      
      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 20, 5]} intensity={0.3} color="#6366f1" />
      <directionalLight position={[-10, 20, 5]} intensity={0.2} color="#8b5cf6" />
      <pointLight position={[0, 15, 0]} intensity={0.5} color="#4f46e5" />
      
      {/* Scene elements */}
      <CameraController />
      <Stars />
      <Ground />
      <Street />
      <CityBuildings />
      <House />
    </>
  )
}
