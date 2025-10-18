'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Trophy, 
  Star, 
  Clock, 
  Users, 
  Crown,
  Sparkles,
  Award,
  TrendingUp,
  Plus,
  Filter
} from 'lucide-react'

interface Theme {
  id: string
  title: string
  description: string
  image: string
  startDate: string
  endDate: string
  isActive: boolean
  submissions: number
  participants: number
  prizes: string[]
  requirements: string[]
  tags: string[]
}

interface ThemeSubmission {
  id: string
  title: string
  author: {
    name: string
    avatar: string
    verified: boolean
  }
  image: string
  votes: number
  rank?: number
  createdAt: string
  description: string
}

export default function WeeklyThemes() {
  const [themes, setThemes] = useState<Theme[]>([])
  const [activeTheme, setActiveTheme] = useState<Theme | null>(null)
  const [submissions, setSubmissions] = useState<ThemeSubmission[]>([])
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  useEffect(() => {
    // Mock data - in real implementation, this would come from the API
    const mockThemes: Theme[] = [
      {
        id: '1',
        title: 'Dark Future',
        description: 'Embrace the darkness with futuristic armor and mysterious shaders. Show us your vision of a dark, technological future.',
        image: '/themes/dark-future.jpg',
        startDate: '2024-01-15',
        endDate: '2024-01-22',
        isActive: true,
        submissions: 247,
        participants: 189,
        prizes: ['Exotic Shader', '1000 Silver', 'Exclusive Emblem'],
        requirements: ['Must use dark-themed shaders', 'Futuristic armor pieces preferred', 'Include at least one exotic piece'],
        tags: ['dark', 'futuristic', 'exotic', 'mysterious']
      },
      {
        id: '2',
        title: 'Solar Royalty',
        description: 'Channel the power of the sun with golden armor and fiery shaders. Create a regal look fit for a Solar monarch.',
        image: '/themes/solar-royalty.jpg',
        startDate: '2024-01-08',
        endDate: '2024-01-15',
        isActive: false,
        submissions: 312,
        participants: 256,
        prizes: ['Solar-themed Exotic', '2000 Silver', 'Royal Emblem'],
        requirements: ['Solar subclass required', 'Gold or fire-themed shaders', 'Regal armor aesthetic'],
        tags: ['solar', 'royal', 'gold', 'fire']
      }
    ]

    const mockSubmissions: ThemeSubmission[] = [
      {
        id: '1',
        title: 'Void Emperor',
        description: 'A commanding Titan build that embodies the power of the void and the authority of an emperor.',
        author: {
          name: 'VoidLord',
          avatar: '/avatars/voidlord.jpg',
          verified: true
        },
        image: '/submissions/void-emperor.jpg',
        votes: 1247,
        rank: 1,
        createdAt: '2 hours ago'
      },
      {
        id: '2',
        title: 'Shadow Assassin',
        description: 'A sleek Hunter build perfect for the dark future theme.',
        author: {
          name: 'ShadowStrike',
          avatar: '/avatars/shadowstrike.jpg',
          verified: false
        },
        image: '/submissions/shadow-assassin.jpg',
        votes: 1089,
        rank: 2,
        createdAt: '4 hours ago'
      },
      {
        id: '3',
        title: 'Necromancer Warlock',
        description: 'A mystical Warlock that commands the darkness itself.',
        author: {
          name: 'NecroMage',
          avatar: '/avatars/necromage.jpg',
          verified: true
        },
        image: '/submissions/necromancer.jpg',
        votes: 956,
        rank: 3,
        createdAt: '6 hours ago'
      }
    ]

    setThemes(mockThemes)
    setActiveTheme(mockThemes.find(t => t.isActive) || null)
    setSubmissions(mockSubmissions)
  }, [])

  const getTimeRemaining = (endDate: string) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = end.getTime() - now.getTime()
    
    if (diff <= 0) return 'Ended'
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    
    return `${days}d ${hours}h left`
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-400" />
      case 2: return <Award className="w-5 h-5 text-gray-400" />
      case 3: return <Award className="w-5 h-5 text-amber-600" />
      default: return <Star className="w-5 h-5 text-slate-400" />
    }
  }

  return (
    <section className="pt-20 min-h-screen bg-destiny-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-destiny-gold to-yellow-400 bg-clip-text text-transparent">
              Weekly Themes
            </span>
          </h2>
          <p className="text-xl text-slate-300">Participate in themed fashion contests and win prizes</p>
        </motion.div>

        {/* Active Theme */}
        {activeTheme && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="destiny-card overflow-hidden mb-8"
          >
            <div className="relative h-64 bg-gradient-to-br from-slate-700 to-slate-800">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute top-6 left-6 right-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-lg flex items-center justify-center">
                      <Crown className="w-6 h-6 text-destiny-dark" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Current Theme</h3>
                      <p className="text-slate-300">Active Contest</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-destiny-gold font-semibold text-lg">
                      {getTimeRemaining(activeTheme.endDate)}
                    </div>
                    <div className="text-slate-400 text-sm">Time Remaining</div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-3xl font-bold text-white mb-2">{activeTheme.title}</h2>
                <p className="text-slate-300 text-lg mb-4">{activeTheme.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeTheme.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-destiny-gold/20 text-destiny-gold text-sm rounded-full border border-destiny-gold/30"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-300">{activeTheme.participants} participants</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-300">{activeTheme.submissions} submissions</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSubmitModal(true)}
                    className="destiny-button flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Submit Outfit</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Theme Requirements & Prizes */}
        {activeTheme && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="destiny-card p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-destiny-gold" />
                Requirements
              </h3>
              <ul className="space-y-2">
                {activeTheme.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start space-x-2 text-slate-300">
                    <div className="w-2 h-2 bg-destiny-gold rounded-full mt-2 flex-shrink-0" />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="destiny-card p-6"
            >
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-destiny-gold" />
                Prizes
              </h3>
              <div className="space-y-3">
                {activeTheme.prizes.map((prize, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-lg flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-destiny-dark" />
                    </div>
                    <span className="text-slate-300">{prize}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="destiny-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-white flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-destiny-gold" />
              Current Leaderboard
            </h3>
            <div className="flex items-center space-x-2 text-slate-400">
              <Clock className="w-4 h-4" />
              <span>Updated 2 hours ago</span>
            </div>
          </div>

          <div className="space-y-4">
            {submissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12">
                  {submission.rank ? getRankIcon(submission.rank) : <span className="text-slate-400 font-bold">#{index + 1}</span>}
                </div>
                
                <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                  <Star className="w-8 h-8 text-slate-500" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-white font-semibold">{submission.title}</h4>
                    {submission.author.verified && (
                      <div className="w-4 h-4 bg-destiny-gold rounded-full flex items-center justify-center">
                        <Star className="w-2 h-2 text-destiny-dark" />
                      </div>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm mb-2">{submission.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span>by {submission.author.name}</span>
                    <span>•</span>
                    <span>{submission.createdAt}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-destiny-gold font-bold text-lg">{submission.votes}</div>
                  <div className="text-slate-400 text-sm">votes</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Past Themes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8"
        >
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Calendar className="w-6 h-6 mr-2 text-destiny-gold" />
            Past Themes
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themes.filter(t => !t.isActive).map((theme, index) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                className="destiny-card overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <div className="h-32 bg-gradient-to-br from-slate-700 to-slate-800 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-white font-bold text-lg">{theme.title}</h4>
                    <p className="text-slate-300 text-sm line-clamp-2">{theme.description}</p>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <span>{theme.submissions} submissions</span>
                      <span>{theme.participants} participants</span>
                    </div>
                    <span className="text-slate-500 text-sm">Ended</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {theme.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
