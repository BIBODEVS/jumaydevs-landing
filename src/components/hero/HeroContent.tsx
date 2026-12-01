import { useI18n } from '../../i18n'
import { useCameraAnimation } from '../../hooks/useCameraAnimation'

export function HeroContent() {
  const { t } = useI18n()
  const { animationPhase, animationProgress, startAnimation } = useCameraAnimation()
  if (animationPhase === 'arrived' || (animationPhase === 'returning' && animationProgress > 0.3)) return null

  const departing = animationPhase === 'moving'
  const returnFade = animationPhase === 'returning' ? animationProgress / 0.3 : 0

  return (
    <div
      className="hero-copy relative z-10"
      data-departing={departing}
      inert={departing}
      style={returnFade ? {
        opacity: 1 - returnFade,
        transform: `translateY(${-50 * returnFade}px) scale(${1 - 0.1 * returnFade})`
      } : undefined}
    >
      <h1>{t.hero.subtitle}</h1>
      <p>{t.hero.description}</p>
      <button 
        onClick={startAnimation}
        className="brand-button"
      >
        {t.hero.cta}
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
      </button>
    </div>
  )
}
