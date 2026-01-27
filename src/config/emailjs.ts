// EmailJS Configuration
// Get these values from your EmailJS dashboard: https://dashboard.emailjs.com

export const EMAILJS_CONFIG = {
  // Your EmailJS Service ID (e.g., 'service_xxxxxxx')
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  
  // Your EmailJS Template ID (e.g., 'template_xxxxxxx')
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  
  // Your EmailJS Public Key (e.g., 'xxxxxxxxxxxxxxx')
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
}

// Check if EmailJS is configured
export const isEmailJSConfigured = () => {
  return !!(
    EMAILJS_CONFIG.serviceId &&
    EMAILJS_CONFIG.templateId &&
    EMAILJS_CONFIG.publicKey
  )
}
