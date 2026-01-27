export interface TranslationData {
  title: string
  hero: {
    subtitle: string
    description: string
    cta: string
  }
  form: {
    title: string
    name: string
    namePlaceholder: string
    telegram: string
    telegramPlaceholder: string
    phone: string
    phonePlaceholder: string
    send: string
    sending: string
    success: string
    back: string
    error: string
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
    form: {
      title: 'Свяжитесь с нами',
      name: 'Имя',
      namePlaceholder: 'Ваше имя',
      telegram: 'Telegram',
      telegramPlaceholder: '@username',
      phone: 'Телефон',
      phonePlaceholder: '+7 999 123 4567',
      send: 'Отправить',
      sending: 'Отправка...',
      success: 'Сообщение отправлено!',
      back: 'Назад',
      error: 'Не удалось отправить сообщение. Попробуйте ещё раз.',
    },
  },
  en: {
    title: 'Jumay Devs — Development for Startups',
    hero: {
      subtitle: 'Development team for startups and digital products',
      description: 'Outsource development of websites, mobile apps, and Web3 solutions. From idea to production and support.',
      cta: 'Contact Us',
    },
    form: {
      title: 'Contact Us',
      name: 'Name',
      namePlaceholder: 'Your name',
      telegram: 'Telegram',
      telegramPlaceholder: '@username',
      phone: 'Phone',
      phonePlaceholder: '+1 234 567 8900',
      send: 'Send',
      sending: 'Sending...',
      success: 'Message sent successfully!',
      back: 'Back',
      error: 'Failed to send message. Please try again.',
    },
  },
}

export type Language = keyof typeof translations
