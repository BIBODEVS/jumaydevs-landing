import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { I18nProvider } from './i18n'
import { HeroSection } from './components/hero'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import './index.css'

function HomePage() {
  return (
    <div className="min-h-screen bg-[#101813]">
      <header className="masthead">
        <div className="brand"><img src="/jumay-devs.webp" alt="" width="48" height="48" />Jumay Devs</div>
        <LanguageSwitcher />
      </header>
      <HeroSection />
    </div>
  )
}

function AppContent() {
  return (
    <I18nProvider>
      <HomePage />
    </I18nProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* English routes with :lang param */}
        <Route path="/:lang/*" element={<AppContent />} />
        {/* Russian (default) routes */}
        <Route path="/*" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
