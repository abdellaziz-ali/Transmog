'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  User, 
  Star, 
  Trophy, 
  Heart, 
  Eye, 
  Settings, 
  Edit3, 
  Camera,
  Shield,
  Zap,
  Crown,
  Palette,
  Calendar
} from 'lucide-react'

interface UserProfile {
  _id: string
  username: string
  email: string
  avatar?: string
  bio?: string
  verified: boolean
  dripRating: number
  totalSubmissions: number
  totalVotes: number
  joinedAt: string
  socialLinks: {
    twitter?: string
    youtube?: string
    twitch?: string
  }
  achievements: string[]
}

interface UserOutfit {
  _id: string
  title: string
  description: string
  guardianClass: 'titan' | 'hunter' | 'warlock'
  image?: string
  votes: {
    up: number
    down: number
    total: number
  }
  averageRating: number
  views: number
  createdAt: string
  tags: string[]
}

export default function Profile() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [outfits, setOutfits] = useState<UserOutfit[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'outfits' | 'stats' | 'settings'>('outfits')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated' && session?.user?.id) {
      fetchProfile()
      fetchOutfits()
    }
  }, [status, session, router])

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/users/${session?.user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setProfile(data)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const fetchOutfits = async () => {
    try {
      const response = await fetch(`/api/users/${session?.user?.id}/outfits`)
      if (response.ok) {
        const data = await response.json()
        setOutfits(data)
      }
    } catch (error) {
      console.error('Error fetching outfits:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getClassIcon = (classType: string) => {
    switch (classType) {
      case 'titan': return <Shield className="w-4 h-4 text-blue-400" />
      case 'hunter': return <Zap className="w-4 h-4 text-green-400" />
      case 'warlock': return <Crown className="w-4 h-4 text-purple-400" />
      default: return null
    }
  }

  const getDripColor = (rating: number) => {
    if (rating >= 90) return 'from-green-500 to-emerald-500'
    if (rating >= 80) return 'from-yellow-500 to-orange-500'
    if (rating >= 70) return 'from-orange-500 to-red-500'
    return 'from-red-500 to-red-700'
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-destiny-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-destiny-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-destiny-dark flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Profile not found</h2>
          <p className="text-slate-300">There was an error loading your profile.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-destiny-dark pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="destiny-card p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-full flex items-center justify-center">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.username}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-destiny-dark" />
                )}
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors duration-300">
                <Camera className="w-4 h-4 text-slate-300" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{profile.username}</h1>
                {profile.verified && (
                  <div className="w-6 h-6 bg-destiny-gold rounded-full flex items-center justify-center">
                    <Star className="w-3 h-3 text-destiny-dark" />
                  </div>
                )}
                <button className="p-2 text-slate-400 hover:text-white transition-colors duration-300">
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              
              {profile.bio && (
                <p className="text-slate-300 mb-4 max-w-md">{profile.bio}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>Joined {new Date(profile.joinedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>{profile.totalSubmissions} outfits</span>
                <span>•</span>
                <span>{profile.totalVotes} votes</span>
              </div>

              {/* Social Links */}
              {Object.values(profile.socialLinks).some(link => link) && (
                <div className="flex space-x-4 mt-4">
                  {profile.socialLinks.twitter && (
                    <a
                      href={profile.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-destiny-gold transition-colors duration-300"
                    >
                      <span className="text-xs font-bold text-slate-300">T</span>
                    </a>
                  )}
                  {profile.socialLinks.youtube && (
                    <a
                      href={profile.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-destiny-gold transition-colors duration-300"
                    >
                      <span className="text-xs font-bold text-slate-300">Y</span>
                    </a>
                  )}
                  {profile.socialLinks.twitch && (
                    <a
                      href={profile.socialLinks.twitch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-destiny-gold transition-colors duration-300"
                    >
                      <span className="text-xs font-bold text-slate-300">T</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Drip Rating */}
            <div className="text-center">
              <div className={`w-20 h-20 bg-gradient-to-br ${getDripColor(profile.dripRating)} rounded-full flex items-center justify-center mb-2`}>
                <span className="text-2xl font-bold text-white">{profile.dripRating}</span>
              </div>
              <p className="text-slate-300 text-sm">Drip Rating</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8">
          {[
            { id: 'outfits', label: 'My Outfits', icon: Palette },
            { id: 'stats', label: 'Statistics', icon: Trophy },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-destiny-gold text-destiny-dark'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'outfits' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outfits.map((outfit, index) => (
                <motion.div
                  key={outfit._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="destiny-card overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
                >
                  <div className="relative h-48 bg-gradient-to-br from-slate-700 to-slate-800">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getDripColor(outfit.averageRating)} text-white`}>
                        {outfit.averageRating} Drip
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      {getClassIcon(outfit.guardianClass)}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg mb-1">{outfit.title}</h3>
                      <p className="text-slate-300 text-sm line-clamp-2">{outfit.description}</p>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4 text-sm text-slate-400">
                        <span className="flex items-center space-x-1">
                          <Heart className="w-3 h-3" />
                          <span>{outfit.votes.up}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Eye className="w-3 h-3" />
                          <span>{outfit.views}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(outfit.createdAt).toLocaleDateString()}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {outfit.tags.slice(0, 3).map((tag) => (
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

            {outfits.length === 0 && (
              <div className="text-center py-12">
                <Palette className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-400 mb-2">No outfits yet</h3>
                <p className="text-slate-500 mb-6">Start building your first Guardian outfit!</p>
                <button className="destiny-button">
                  Create Outfit
                </button>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'stats' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div className="destiny-card p-6 text-center">
              <Trophy className="w-8 h-8 text-destiny-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{profile.dripRating}</div>
              <div className="text-slate-400 text-sm">Drip Rating</div>
            </div>
            <div className="destiny-card p-6 text-center">
              <Palette className="w-8 h-8 text-destiny-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{profile.totalSubmissions}</div>
              <div className="text-slate-400 text-sm">Outfits Created</div>
            </div>
            <div className="destiny-card p-6 text-center">
              <Heart className="w-8 h-8 text-destiny-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{profile.totalVotes}</div>
              <div className="text-slate-400 text-sm">Votes Cast</div>
            </div>
            <div className="destiny-card p-6 text-center">
              <Eye className="w-8 h-8 text-destiny-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">
                {outfits.reduce((sum, outfit) => sum + outfit.views, 0)}
              </div>
              <div className="text-slate-400 text-sm">Total Views</div>
            </div>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="destiny-card p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Account Settings</h3>
            <p className="text-slate-400">Settings panel coming soon...</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
