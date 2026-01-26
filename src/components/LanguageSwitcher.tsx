import { useI18n } from '../i18n'

export function LanguageSwitcher() {
  const { lang, switchLanguage } = useI18n()

  return (
    <div className="absolute top-6 right-6 z-20 flex gap-1 bg-white/5 backdrop-blur-sm rounded-lg p-1 border border-white/10">
      <button
        onClick={() => switchLanguage('ru')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          lang === 'ru'
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
            : 'text-gray-400 hover:text-white hover:bg-white/10'
        }`}
      >
        RU
      </button>
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          lang === 'en'
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
            : 'text-gray-400 hover:text-white hover:bg-white/10'
        }`}
      >
        EN
      </button>
    </div>
  )
}
