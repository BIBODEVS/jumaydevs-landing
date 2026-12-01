import { useMemo } from 'react'
import { Building, BuildingWithWindows } from './Building'
import { seededRandom } from '../../utils/seededRandom'

interface BuildingData {
  position: [number, number, number]
  height: number
  width: number
  depth: number
  color: string
  hasWindows: boolean
  seed: number
}

const BUILDING_COLORS = ['#24392f', '#35463c', '#41534a', '#293b36', '#47564c', '#374e44']

const SKYSCRAPER_POSITIONS: [number, number][] = [
  [-15, -10], [15, -10], [-20, -20], [20, -20],
  [-10, -25], [10, -25], [-18, -30], [18, -30], [-12, -15], [12, -15]
]

export function CityBuildings() {
  const buildings = useMemo(() => {
    const buildingData: BuildingData[] = []
    let seedCounter = 0
    
    // Street corridor width (buildings stay outside this area)
    const streetWidth = 5
    
    // Create grid of buildings
    for (let x = -30; x <= 30; x += 3) {
      for (let z = -40; z <= 5; z += 3) {
        // Skip street corridor area (center of scene)
        // This creates a clear path from the camera to the house
        if (Math.abs(x) < streetWidth) continue
        
        // Also skip the area right in front where text is
        if (Math.abs(x) < 8 && z > -5) continue
        
        seedCounter++
        const height = 2 + seededRandom(seedCounter) * 12
        const width = 1.5 + seededRandom(seedCounter + 100) * 1.5
        const depth = 1.5 + seededRandom(seedCounter + 200) * 1.5
        const colorIndex = Math.floor(seededRandom(seedCounter + 300) * BUILDING_COLORS.length)
        const color = BUILDING_COLORS[colorIndex]
        
        // Add some randomness to position, but keep away from street
        let offsetX = (seededRandom(seedCounter + 400) - 0.5) * 1
        // Push buildings slightly away from street
        if (x > 0) offsetX = Math.max(0, offsetX)
        if (x < 0) offsetX = Math.min(0, offsetX)
        
        const offsetZ = (seededRandom(seedCounter + 500) - 0.5) * 1
        
        buildingData.push({
          position: [x + offsetX, 0, z + offsetZ],
          height,
          width,
          depth,
          color,
          hasWindows: z > -20 && seededRandom(seedCounter + 600) > 0.5,
          seed: seedCounter
        })
      }
    }
    
    // Add taller skyscrapers (positioned away from street)
    SKYSCRAPER_POSITIONS.forEach(([x, z], i) => {
      // Skip skyscrapers that would block the street
      if (Math.abs(x) < 6) return
      
      seedCounter = 10000 + i
      const height = 15 + seededRandom(seedCounter) * 10
      const colorIndex = Math.floor(seededRandom(seedCounter + 100) * BUILDING_COLORS.length)
      buildingData.push({
        position: [x + (seededRandom(seedCounter + 200) - 0.5) * 2, 0, z],
        height,
        width: 2 + seededRandom(seedCounter + 300),
        depth: 2 + seededRandom(seedCounter + 400),
        color: BUILDING_COLORS[colorIndex],
        hasWindows: true,
        seed: seedCounter
      })
    })
    
    return buildingData
  }, [])

  return (
    <group>
      {buildings.map((building, i) => (
        building.hasWindows ? (
          <BuildingWithWindows key={i} {...building} />
        ) : (
          <Building key={i} {...building} />
        )
      ))}
    </group>
  )
}
