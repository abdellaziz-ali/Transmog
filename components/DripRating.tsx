'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  TrendingUp, 
  Clock, 
  User,
  Heart,
  MessageCircle,
  Share2,
  Filter,
  Search
} from 'lucide-react'

interface OutfitSubmission {
  id: string
  title: string
  description: string
  author: {
    name: string
    avatar: string
    verified: boolean
  }
  guardianClass: 'titan' | 'hunter' | 'warlock'
  armorPieces: string[]
  shaders: string[]
  image: string
  dripRating: number
  votes: {
    up: number
    down: number
  }
  comments: number
  createdAt: string
  tags: string[]
}

export default function DripRating() {
  const [submissions, setSubmissions] = useState<OutfitSubmission[]>([])
  const [filter, setFilter] = useState<'all' | 'trending' | 'recent' | 'top'>('trending')
  const [searchQuery, setSearchQuery] = useState('')
  const [userVotes, setUserVotes] = useState<Record<string, 'up' | 'down' | null>>({})

  // Mock data - in real implementation, this would come from the API
  useEffect(() => {
    const mockSubmissions: OutfitSubmission[] = [
      {
        id: '1',
        title: 'Midnight Assassin',
        description: 'A sleek Hunter look perfect for stealth operations in the Dreaming City.',
        author: {
          name: 'GuardianX',
          avatar: '/avatars/guardian1.jpg',
          verified: true
        },
        guardianClass: 'hunter',
        armorPieces: ['Orpheus Rig', 'Graviton Forfeit', 'Lucky Pants'],
        shaders: ['Midnight Smith', 'Calus\'s Selected'],
        image: '/outfits/hunter-stealth.jpg',
        dripRating: 94,
        votes: { up: 1247, down: 23 },
        comments: 89,
        createdAt: '2 hours ago',
        tags: ['stealth', 'hunter', 'exotic', 'pvp']
      },
      {
        id: '2',
        title: 'Solar Titan Commander',
        description: 'Channeling the power of the sun with this commanding Titan build.',
        author: {
          name: 'SolarFlame',
          avatar: '/avatars/guardian2.jpg',
          verified: false
        },
        guardianClass: 'titan',
        armorPieces: ['Helm of Saint-14', 'Synthoceps', 'Dunemarchers'],
        shaders: ['Calus\'s Selected', 'Midnight Smith'],
        image: '/outfits/titan-solar.jpg',
        dripRating: 87,
        votes: { up: 892, down: 45 },
        comments: 67,
        createdAt: '5 hours ago',
        tags: ['solar', 'titan', 'exotic', 'pve']
      },
      {
        id: '3',
        title: 'Void Warlock Scholar',
        description: 'A mystical Warlock build focused on void energy and ancient knowledge.',
        author: {
          name: 'VoidScholar',
          avatar: '/avatars/guardian3.jpg',
          verified: true
        },
        guardianClass: 'warlock',
        armorPieces: ['Nezarec\'s Sin', 'Contraverse Hold', 'Transversive Steps'],
        shaders: ['Midnight Smith', 'Calus\'s Selected'],
        image: '/outfits/warlock-void.jpg',
        dripRating: 91,
        votes: { up: 1056, down: 34 },
        comments: 78,
        createdAt: '1 day ago',
        tags: ['void', 'warlock', 'exotic', 'pve']
      }
    ]
    setSubmissions(mockSubmissions)
  }, [])

  const handleVote = (submissionId: string, voteType: 'up' | 'down') => {
    const currentVote = userVotes[submissionId]
    const submission = submissions.find(s => s.id === submissionId)
    
    if (!submission) return

    let newVotes = { ...submission.votes }
    let newUserVotes = { ...userVotes }

    // Remove previous vote if exists
    if (currentVote === 'up') {
      newVotes.up -= 1
    } else if (currentVote === 'down') {
      newVotes.down -= 1
    }

    // Add new vote if different from current
    if (currentVote !== voteType) {
      newVotes[voteType] += 1
      newUserVotes[submissionId] = voteType
    } else {
      newUserVotes[submissionId] = null
    }

    // Update drip rating
    const totalVotes = newVotes.up + newVotes.down
    const newDripRating = totalVotes > 0 ? Math.round((newVotes.up / totalVotes) * 100) : 0

    setSubmissions(prev => prev.map(s => 
      s.id === submissionId 
        ? { ...s, votes: newVotes, dripRating: newDripRating }
        : s
    ))
    setUserVotes(newUserVotes)
  }

  const filteredSubmissions = submissions.filter(submission => {
    const matchesFilter = filter === 'all' || 
      (filter === 'trending' && submission.dripRating > 85) ||
      (filter === 'recent' && submission.createdAt.includes('hour')) ||
      (filter === 'top' && submission.dripRating > 90)
    
    const matchesSearch = searchQuery === '' || 
      submission.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesFilter && matchesSearch
  })

  const getDripColor = (rating: number) => {
    if (rating >= 90) return 'from-green-500 to-emerald-500'
    if (rating >= 80) return 'from-yellow-500 to-orange-500'
    if (rating >= 70) return 'from-orange-500 to-red-500'
    return 'from-red-500 to-red-700'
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
              Drip Rating
            </span>
          </h2>
          <p className="text-xl text-slate-300">Rate and discover the best Guardian fashion</p>
        </motion.div>

        {/* Filters and Search */}
        <div className="destiny-card p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'trending', label: 'Trending', icon: TrendingUp },
                { id: 'recent', label: 'Recent', icon: Clock },
                { id: 'top', label: 'Top Rated', icon: Star },
                { id: 'all', label: 'All', icon: Filter }
              ].map((filterOption) => {
                const Icon = filterOption.icon
                return (
                  <button
                    key={filterOption.id}
                    onClick={() => setFilter(filterOption.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
                      filter === filterOption.id
                        ? 'border-destiny-gold bg-destiny-gold/10 text-destiny-gold'
                        : 'border-slate-600 hover:border-slate-500 text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{filterOption.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search outfits, tags, or authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="destiny-input w-full pl-10 pr-4"
              />
            </div>
          </div>
        </div>

        {/* Submissions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubmissions.map((submission, index) => (
            <motion.div
              key={submission.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="destiny-card overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-slate-700 to-slate-800">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getDripColor(submission.dripRating)} text-white`}>
                    {submission.dripRating} Drip
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-slate-800/80 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4 text-destiny-gold" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg mb-1">{submission.title}</h3>
                  <p className="text-slate-300 text-sm line-clamp-2">{submission.description}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Author */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-destiny-dark" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-medium">{submission.author.name}</span>
                      {submission.author.verified && (
                        <div className="w-4 h-4 bg-destiny-gold rounded-full flex items-center justify-center">
                          <Star className="w-2 h-2 text-destiny-dark" />
                        </div>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm">{submission.createdAt}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {submission.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleVote(submission.id, 'up')}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                        userVotes[submission.id] === 'up'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-slate-700/50 text-slate-300 hover:bg-green-500/20 hover:text-green-400'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{submission.votes.up}</span>
                    </button>
                    
                    <button
                      onClick={() => handleVote(submission.id, 'down')}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                        userVotes[submission.id] === 'down'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-slate-700/50 text-slate-300 hover:bg-red-500/20 hover:text-red-400'
                      }`}
                    >
                      <ThumbsDown className="w-4 h-4" />
                      <span className="text-sm font-medium">{submission.votes.down}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors duration-300">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">{submission.comments}</span>
                    </button>
                    <button className="text-slate-400 hover:text-white transition-colors duration-300">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredSubmissions.length === 0 && (
          <div className="text-center py-12">
            <Star className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">No outfits found</h3>
            <p className="text-slate-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </section>
  )
}
