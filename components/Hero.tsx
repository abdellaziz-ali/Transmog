'use client'

import { motion } from 'framer-motion'
import { Star, Palette, Users, Trophy, ArrowRight, Sparkles } from 'lucide-react'

interface HeroProps {
  onGetStarted: () => void
}

export default function Hero({ onGetStarted }: HeroProps) {
  const features = [
    {
      icon: Palette,
      title: 'Outfit Builder',
      description: 'Create stunning Guardian looks with our visual builder'
    },
    {
      icon: Star,
      title: 'Drip Rating',
      description: 'Rate and discover the best fashion in the community'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Share your creations and get inspired by others'
    },
    {
      icon: Trophy,
      title: 'Weekly Themes',
      description: 'Participate in themed fashion contests'
    }
  ]

  return (
    <section className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-destiny-dark via-slate-900 to-destiny-blue/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-destiny-gold/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-destiny-purple/10 rounded-full blur-3xl animate-pulse-slow" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main Title */}
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-destiny-gold/10 backdrop-blur-sm border border-destiny-gold/20 rounded-full px-6 py-2"
            >
              <Sparkles className="w-5 h-5 text-destiny-gold" />
              <span className="text-destiny-gold font-semibold">Destiny 2 Fashion Hub</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white text-shadow">
              <span className="bg-gradient-to-r from-destiny-gold via-yellow-400 to-destiny-gold bg-clip-text text-transparent">
                Transmog Temple
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Build, showcase, and rate Guardian outfits. Discover shader combinations and participate in weekly fashion events.
            </p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={onGetStarted}
              className="destiny-button text-lg px-8 py-4 flex items-center space-x-2 group"
            >
              <span>Start Building</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="destiny-card px-8 py-4 text-slate-300 hover:text-white transition-colors duration-300 flex items-center space-x-2 group">
              <span>View Gallery</span>
              <Star className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="destiny-card p-6 text-center hover:scale-105 transition-transform duration-300 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-destiny-dark" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
