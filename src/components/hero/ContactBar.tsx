import { TelegramIcon, EmailIcon, PhoneIcon, LocationIcon } from '../icons'

export function ContactBar() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-10">
      <div className="bg-gradient-to-t from-[#050510] to-transparent pt-16 pb-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-400">
            <a 
              href="https://t.me/Jumaydev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
            >
              <TelegramIcon />
              <span>@Jumaydev</span>
            </a>
            
            <a 
              href="mailto:jumaydev@gmail.com"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
            >
              <EmailIcon />
              <span>jumaydev@gmail.com</span>
            </a>
            
            <a 
              href="tel:+998904790006"
              className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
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
