export interface TranslationData {
  title: string
  hero: {
    subtitle: string
    description: string
    cta: string
  }
}

export const translations: Record<'ru' | 'en', TranslationData> = {
  ru: {
    title: 'Jumay Devs — Разработка для стартапов',
    hero: {
      subtitle: 'Команда разработки для стартапов и digital-продуктов',
      description: 'Аутсорс разработка веб-сайтов, мобильных приложений и Web3 решений. От идеи до продакшена и поддержки.',
      cta: 'Связаться с нами',
    },
  },
  en: {
    title: 'Jumay Devs — Development for Startups',
    hero: {
      subtitle: 'Development team for startups and digital products',
      description: 'Outsource development of websites, mobile apps, and Web3 solutions. From idea to production and support.',
      cta: 'Contact Us',
    },
  },
}

export type Language = keyof typeof translations
