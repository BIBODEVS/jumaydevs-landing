import { createContext, useContext, useMemo, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { translations, type Language, type TranslationData } from './translations'

interface I18nContextValue {
  lang: Language
  t: TranslationData
  switchLanguage: (lang: Language) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { lang } = useParams<{ lang?: string }>()
  const navigate = useNavigate()
  const location = useLocation()

  // Determine current language from URL
  const currentLang: Language = lang === 'en' ? 'en' : 'ru'

  const t = useMemo(() => translations[currentLang], [currentLang])

  // Update document title
  useEffect(() => {
    document.title = t.title
    document.documentElement.lang = currentLang
  }, [t.title, currentLang])

  const switchLanguage = (newLang: Language) => {
    const currentPath = location.pathname

    if (newLang === 'ru') {
      // Remove /en prefix for Russian (default)
      const newPath = currentPath.replace(/^\/en\/?/, '/') || '/'
      navigate(newPath)
    } else {
      // Add /en prefix for English
      const pathWithoutLang = currentPath.replace(/^\/en\/?/, '/') || '/'
      const newPath = `/en${pathWithoutLang === '/' ? '' : pathWithoutLang}`
      navigate(newPath || '/en')
    }
  }

  const value: I18nContextValue = {
    lang: currentLang,
    t,
    switchLanguage,
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
