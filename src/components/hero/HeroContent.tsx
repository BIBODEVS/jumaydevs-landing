export function HeroContent() {
  return (
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
        Jumay <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">Devs</span>
      </h1>
      
      <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 mb-4 font-medium">
        Команда разработки для стартапов и digital-продуктов
      </p>
      
      <p className="text-base md:text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        Аутсорс разработка веб-сайтов, мобильных приложений и Web3 решений. 
        От идеи до продакшена и поддержки.
      </p>
      
      <a 
        href="mailto:jumaydev@gmail.com"
        className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105"
      >
        Связаться с нами
      </a>
    </div>
  )
}
