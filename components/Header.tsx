'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Menu, X, User, LogIn, Star, Palette, Calendar, Search, LogOut } from 'lucide-react'

interface HeaderProps {
  onSectionChange: (section: string) => void
}

export default function Header({ onSectionChange }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { data: session, status } = useSession()

  const navigation = [
    { name: 'Home', id: 'hero', icon: Star },
    { name: 'Outfit Builder', id: 'builder', icon: Palette },
    { name: 'Drip Rating', id: 'rating', icon: Star },
    { name: 'Weekly Themes', id: 'themes', icon: Calendar },
    { name: 'Search', id: 'search', icon: Search },
  ]

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-destiny-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onSectionChange('hero')}
              className="flex items-center space-x-2 text-destiny-gold hover:text-yellow-400 transition-colors duration-300"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-destiny-dark" />
              </div>
              <span className="text-xl font-bold text-glow">Transmog Temple</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className="flex items-center space-x-2 text-slate-300 hover:text-destiny-gold transition-colors duration-300 group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span>{item.name}</span>
                </button>
              )
            })}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {status === 'authenticated' && session ? (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => window.location.href = '/profile'}
                  className="flex items-center space-x-2 text-slate-300 hover:text-destiny-gold transition-colors duration-300"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:block">{session.user?.name || 'Profile'}</span>
                </button>
                <button 
                  onClick={() => signOut()}
                  className="flex items-center space-x-2 text-slate-300 hover:text-red-400 transition-colors duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:block">Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <a 
                  href="/auth/signin"
                  className="destiny-card px-4 py-2 text-slate-300 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </a>
                <a 
                  href="/auth/signup"
                  className="destiny-button flex items-center space-x-2"
                >
                  <User className="w-4 h-4" />
                  <span>Sign Up</span>
                </a>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-slate-300 hover:text-destiny-gold transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-destiny-gold/20">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSectionChange(item.id)
                      setIsMenuOpen(false)
                    }}
                    className="flex items-center space-x-3 text-slate-300 hover:text-destiny-gold transition-colors duration-300 py-2"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
