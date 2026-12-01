import { useI18n } from '../i18n'

export function LanguageSwitcher() {
  const { lang, switchLanguage } = useI18n()

  return (
    <div className="languages">
      {(['ru', 'en'] as const).map(language => (
        <button key={language} lang={language} aria-pressed={lang === language}
          aria-label={language === 'en' ? 'English' : 'Русский'}
          onClick={() => switchLanguage(language)}>
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
