import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import './index.css'

// Seeded random number generator for deterministic results
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000
  return x - Math.floor(x)
}

// Building component for the city
function Building({ position, height, width, depth, color }: {
  position: [number, number, number]
  height: number
  width: number
  depth: number
  color: string
}) {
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

// Window lights on buildings
function BuildingWithWindows({ position, height, width, depth, color, seed }: {
  position: [number, number, number]
  height: number
  width: number
  depth: number
  color: string
  seed: number
}) {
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

// Generate city buildings
function CityBuildings() {
  const buildings = useMemo(() => {
    const buildingData: {
      position: [number, number, number]
      height: number
      width: number
      depth: number
      color: string
      hasWindows: boolean
      seed: number
    }[] = []
    
    const colors = ['#1a1a2e', '#16213e', '#0f3460', '#1a1a3e', '#252550', '#2d2d5a']
    let seedCounter = 0
    
    // Create grid of buildings
    for (let x = -30; x <= 30; x += 3) {
      for (let z = -40; z <= 5; z += 3) {
        // Skip center area for better composition
        if (Math.abs(x) < 8 && z > -15) continue
        
        seedCounter++
        const height = 2 + seededRandom(seedCounter) * 12
        const width = 1.5 + seededRandom(seedCounter + 100) * 1.5
        const depth = 1.5 + seededRandom(seedCounter + 200) * 1.5
        const colorIndex = Math.floor(seededRandom(seedCounter + 300) * colors.length)
        const color = colors[colorIndex]
        
        // Add some randomness to position
        const offsetX = (seededRandom(seedCounter + 400) - 0.5) * 1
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
    
    // Add some taller skyscrapers
    const skyscraperPositions: [number, number][] = [
      [-15, -10], [15, -10], [-20, -20], [20, -20],
      [-8, -25], [8, -25], [0, -30], [-12, -15], [12, -15]
    ]
    
    skyscraperPositions.forEach(([x, z], i) => {
      seedCounter = 10000 + i
      const height = 15 + seededRandom(seedCounter) * 10
      const colorIndex = Math.floor(seededRandom(seedCounter + 100) * colors.length)
      buildingData.push({
        position: [x + (seededRandom(seedCounter + 200) - 0.5) * 2, 0, z],
        height,
        width: 2 + seededRandom(seedCounter + 300),
        depth: 2 + seededRandom(seedCounter + 400),
        color: colors[colorIndex],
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

// Ground plane
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -10]}>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#0a0a15" metalness={0.8} roughness={0.6} />
    </mesh>
  )
}

// Camera controller that responds to mouse movement
function CameraController() {
  const { camera } = useThree()
  const mousePosition = useRef({ x: 0, y: 0 })
  const cameraPos = useRef({ x: 0, y: 8 })
  
  // Set initial camera position
  useEffect(() => {
    camera.position.set(0, 8, 20)
    camera.lookAt(0, 3, -15)
  }, [camera])

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mousePosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    // Smoothly interpolate camera position based on mouse
    const targetX = mousePosition.current.x * 5
    const targetY = 8 + mousePosition.current.y * 2
    
    cameraPos.current.x += (targetX - cameraPos.current.x) * 0.02
    cameraPos.current.y += (targetY - cameraPos.current.y) * 0.02
    
    state.camera.position.x = cameraPos.current.x
    state.camera.position.y = cameraPos.current.y
    state.camera.lookAt(0, 3, -15)
  })

  return null
}

// Animated stars in the sky
function Stars() {
  const starsRef = useRef<THREE.Points>(null)
  
  const positions = useMemo(() => {
    const pos = new Float32Array(1000 * 3)
    for (let i = 0; i < 1000; i++) {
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

// City scene
function CityScene() {
  return (
    <>
      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 20, 60]} />
      
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 20, 5]} intensity={0.3} color="#6366f1" />
      <directionalLight position={[-10, 20, 5]} intensity={0.2} color="#8b5cf6" />
      <pointLight position={[0, 15, 0]} intensity={0.5} color="#4f46e5" />
      
      <CameraController />
      <Stars />
      <Ground />
      <CityBuildings />
    </>
  )
}

// Contact icons
function TelegramIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-[#050510]">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Three.js Canvas Background */}
        <div className="absolute inset-0">
          <Canvas>
            <CityScene />
          </Canvas>
        </div>

        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]/50 pointer-events-none" />

        {/* Content Overlay */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            Jumay <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Devs</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-4 font-medium">
            Команда разработки для стартапов и digital-продуктов
          </p>
          
          <p className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Аутсорс разработка веб-сайтов, мобильных приложений и Web3 решений. 
            От идеи до продакшена и поддержки.
          </p>
          
          <a 
            href="mailto:jumaydev@gmail.com"
            className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105"
          >
            Связаться с нами
          </a>
        </div>

        {/* Contact Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="bg-gradient-to-t from-[#050510] to-transparent pt-16 pb-6">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-400">
                <a 
                  href="https://t.me/Jumaydev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
                >
                  <TelegramIcon />
                  <span>@Jumaydev</span>
                </a>
                
                <a 
                  href="mailto:jumaydev@gmail.com"
                  className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
                >
                  <EmailIcon />
                  <span>jumaydev@gmail.com</span>
                </a>
                
                <a 
                  href="tel:+998904790006"
                  className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
                >
                  <PhoneIcon />
                  <span>+998 90 479 00 06</span>
                </a>
                
                <div className="flex items-center gap-2">
                  <LocationIcon />
                  <span>Uzbekistan, Samarkand, Beruni st., 104</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
