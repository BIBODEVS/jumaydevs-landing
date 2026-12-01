import { TelegramIcon, EmailIcon, PhoneIcon, LocationIcon } from '../icons'

export function ContactBar() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-10">
      <div className="contact-strip">
        <div className="mx-auto">
          <div className="contact-links">
            <a 
              href="https://t.me/Jumaydev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#b1e2a7] transition-colors"
            >
              <TelegramIcon />
              <span>@Jumaydev</span>
            </a>
            
            <a 
              href="mailto:jumaydev@gmail.com"
              className="flex items-center gap-2 hover:text-[#b1e2a7] transition-colors"
            >
              <EmailIcon />
              <span>jumaydev@gmail.com</span>
            </a>
            
            <a 
              href="tel:+998904790006"
              className="flex items-center gap-2 hover:text-[#b1e2a7] transition-colors"
            >
              <PhoneIcon />
              <span>+998 90 479 00 06</span>
            </a>
            
            <div className="flex items-center gap-2">
              <LocationIcon />
              <span>Uzbekistan, Samarkand, Beruni st., 104</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
