import { CameraController } from './CameraController'
import { Stars } from './Stars'
import { Ground } from './Ground'
import { CityBuildings } from './CityBuildings'
import { Street } from './Street'
import { House } from './House'

export function CityScene() {
  return (
    <>
      <color attach="background" args={['#20332d']} />
      <fog attach="fog" args={['#20332d', 24, 80]} />
      
      {/* Lighting */}
      <ambientLight intensity={0.85} />
      <directionalLight position={[10, 20, 5]} intensity={1.15} color="#b5d7ae" />
      <directionalLight position={[-10, 20, 5]} intensity={0.65} color="#f2d5a3" />
      <pointLight position={[0, 15, 0]} intensity={0.5} color="#93be87" />
      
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
