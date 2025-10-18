'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-destiny-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-lg flex items-center justify-center">
              <span className="text-destiny-dark font-bold">T</span>
            </div>
            <span className="text-2xl font-bold text-destiny-gold">Transmog Temple</span>
          </div>
          <p className="text-slate-300 mb-6 max-w-md mx-auto">
            The ultimate Destiny 2 fashion hub where Guardians showcase their style, 
            discover new looks, and compete in weekly themed contests.
          </p>
          <div className="flex justify-center space-x-6 text-sm text-slate-400">
            <a href="#builder" className="hover:text-destiny-gold transition-colors duration-300">
              Outfit Builder
            </a>
            <a href="#rating" className="hover:text-destiny-gold transition-colors duration-300">
              Drip Rating
            </a>
            <a href="#themes" className="hover:text-destiny-gold transition-colors duration-300">
              Weekly Themes
            </a>
            <a href="#search" className="hover:text-destiny-gold transition-colors duration-300">
              Search
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800">
            <p className="text-slate-400 text-sm">
              © {currentYear} Transmog Temple. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs mt-2">
              Powered by Bungie API • Made with ❤️ for Guardians
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}