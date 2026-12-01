import { useState, useEffect } from 'react'
import { TelegramIcon, PhoneIcon } from './icons'
import emailjs from '@emailjs/browser'
import { useCameraAnimation } from '../hooks/useCameraAnimation'
import { useI18n } from '../i18n'
import { EMAILJS_CONFIG, isEmailJSConfigured } from '../config/emailjs'

export function ContactForm() {
  const { showForm, startReturnAnimation } = useCameraAnimation()
  const { t } = useI18n()
  
  const [formData, setFormData] = useState({
    name: '',
    telegram: '',
    phone: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Reset submitted state when form is hidden
  useEffect(() => {
    if (!showForm) {
      setSubmitted(false)
    }
  }, [showForm])

  if (!showForm) return null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    // Check if EmailJS is configured
    if (!isEmailJSConfigured()) {
      console.warn('EmailJS not configured. Form data:', formData)
      // Still show success for demo purposes
      setIsSubmitting(false)
      setSubmitted(true)
      setTimeout(() => {
        setFormData({ name: '', telegram: '', phone: '' })
        startReturnAnimation()
      }, 1500)
      return
    }

    try {
      // Send email via EmailJS
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.name,
          telegram: formData.telegram,
          phone: formData.phone,
          // These are common template variables
          to_name: 'Jumay Devs',
          message: `Name: ${formData.name}\nTelegram: ${formData.telegram}\nPhone: ${formData.phone}`,
        },
        EMAILJS_CONFIG.publicKey
      )

      setSubmitted(true)
      
      // Play reverse animation after showing success
      setTimeout(() => {
        setFormData({ name: '', telegram: '', phone: '' })
        startReturnAnimation()
      }, 1500)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError(t.form?.error || 'Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBack = () => {
    startReturnAnimation()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0b140f]/80 backdrop-blur-sm" />
      
      {/* Form container */}
      <div className="relative w-full max-w-md mx-4 animate-slideUp">
        <div className="relative bg-gradient-to-br from-[#233429]/95 to-[#17231b]/95 backdrop-blur-md rounded-2xl border border-[#85bf80]/20 shadow-2xl shadow-[#85bf80]/10 p-8">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#85bf80]/20 to-[#85bf80]/20 rounded-2xl blur-xl -z-10" />
          
          {/* Back button */}
          <button
            onClick={handleBack}
            className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t.form?.back || 'Back'}
          </button>

          {/* Title */}
          <h2 className="text-2xl font-bold text-white text-center mb-6 mt-8">
            {t.form?.title || 'Contact Us'}
          </h2>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-green-400 font-medium">{t.form?.success || 'Message sent successfully!'}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error message */}
              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* Name field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  {t.form?.name || 'Name'}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111c15] border border-[#85bf80]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#85bf80] focus:ring-1 focus:ring-[#85bf80] transition-all"
                  placeholder={t.form?.namePlaceholder || 'Your name'}
                />
              </div>

              {/* Telegram field */}
              <div>
                <label htmlFor="telegram" className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <span aria-hidden="true" className="text-[#99d18d] [&_svg]:size-4"><TelegramIcon /></span>
                  {t.form?.telegram || 'Telegram'}
                </label>
                <input
                  type="text"
                  id="telegram"
                  name="telegram"
                  value={formData.telegram}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#111c15] border border-[#85bf80]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#85bf80] focus:ring-1 focus:ring-[#85bf80] transition-all"
                  placeholder={t.form?.telegramPlaceholder || '@username'}
                />
              </div>

              {/* Phone field */}
              <div>
                <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <span aria-hidden="true" className="text-[#99d18d] [&_svg]:size-4"><PhoneIcon /></span>
                  {t.form?.phone || 'Phone'}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#111c15] border border-[#85bf80]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#85bf80] focus:ring-1 focus:ring-[#85bf80] transition-all"
                  placeholder={t.form?.phonePlaceholder || '+1 234 567 8900'}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="brand-button w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    {t.form?.sending || 'Sending...'}
                  </span>
                ) : (
                  t.form?.send || 'Send'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
