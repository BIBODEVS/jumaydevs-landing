import { Canvas } from '@react-three/fiber'
import { CityScene } from '../three'
import { HeroContent } from './HeroContent'
import { ContactBar } from './ContactBar'
import { ContactForm } from '../ContactForm'
import { CameraAnimationProvider } from '../../context/CameraAnimationContext'

export function HeroSection() {
  return (
    <CameraAnimationProvider>
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Three.js Canvas Background */}
        <div className="absolute inset-0">
          <Canvas>
            <CityScene />
          </Canvas>
        </div>

        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-[#050510]/50 pointer-events-none" />

        {/* Content */}
        <HeroContent />

        {/* Contact Info */}
        <ContactBar />

        {/* Contact Form (appears after animation) */}
        <ContactForm />
      </div>
    </CameraAnimationProvider>
  )
}
