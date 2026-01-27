import { useEffect, useState } from 'react'
import { useI18n } from '../../i18n'
import { useCameraAnimation } from '../../context/CameraAnimationContext'

export function HeroContent() {
  const { t } = useI18n()
  const { animationPhase, animationProgress, startAnimation, setAnimationPhase } = useCameraAnimation()
  const [fadeProgress, setFadeProgress] = useState(0)

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault()
    startAnimation()
  }

  // Handle fade animation
  useEffect(() => {
    if (animationPhase === 'fading') {
      const fadeDuration = 600 // ms
      const startTime = Date.now()
      
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / fadeDuration, 1)
        setFadeProgress(progress)
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          // Fade complete, start camera movement
          setAnimationPhase('moving')
        }
      }
      
      requestAnimationFrame(animate)
    } else if (animationPhase === 'idle') {
      // Reset fade when returning to idle
      setFadeProgress(0)
    }
  }, [animationPhase, setAnimationPhase])

  // Handle visibility during return animation
  useEffect(() => {
    if (animationPhase === 'returning' && animationProgress < 0.3) {
      // Fade back in when camera is almost back
      setFadeProgress(animationProgress / 0.3)
    }
  }, [animationPhase, animationProgress])

  // Hide completely when camera is moving or arrived
  if (animationPhase === 'moving' || animationPhase === 'arrived') return null
  
  // During returning, show when camera gets close
  if (animationPhase === 'returning' && animationProgress > 0.3) return null

  // Calculate opacity
  const opacity = animationPhase === 'fading' 
    ? 1 - fadeProgress 
    : animationPhase === 'returning' 
      ? 1 - (animationProgress / 0.3)
      : 1

  const transform = animationPhase === 'fading'
    ? `translateY(${fadeProgress * -50}px) scale(${1 - fadeProgress * 0.1})`
    : animationPhase === 'returning'
      ? `translateY(${(animationProgress / 0.3) * -50}px) scale(${1 - (animationProgress / 0.3) * 0.1})`
      : 'translateY(0) scale(1)'

  return (
    <div 
      className="relative z-10 text-center px-4 max-w-4xl mx-auto transition-none"
      style={{ 
        opacity, 
        transform,
        pointerEvents: animationPhase === 'fading' ? 'none' : 'auto'
      }}
    >
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
        Jumay <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Devs</span>
      </h1>
      
      <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-4 font-medium">
        {t.hero.subtitle}
      </p>
      
      <p className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        {t.hero.description}
      </p>
      
      <button 
        onClick={handleContactClick}
        className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105"
      >
        {t.hero.cta}
      </button>
    </div>
  )
}
