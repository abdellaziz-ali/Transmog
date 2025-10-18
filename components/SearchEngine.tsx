'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  X, 
  Star, 
  Shield, 
  Zap, 
  Crown,
  Palette,
  Sliders,
  Grid,
  List,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface SearchItem {
  id: string
  name: string
  description: string
  icon: string
  type: 'armor' | 'shader'
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary' | 'exotic'
  class?: 'titan' | 'hunter' | 'warlock'
  slot?: 'helmet' | 'gauntlets' | 'chest' | 'legs' | 'class'
  colors?: string[]
  source?: string
  tags: string[]
}

interface SearchFilters {
  type: 'all' | 'armor' | 'shader'
  class: 'all' | 'titan' | 'hunter' | 'warlock'
  rarity: 'all' | 'common' | 'uncommon' | 'rare' | 'legendary' | 'exotic'
  slot: 'all' | 'helmet' | 'gauntlets' | 'chest' | 'legs' | 'class'
  source: string
  color: string
}

export default function SearchEngine() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState<SearchFilters>({
    type: 'all',
    class: 'all',
    rarity: 'all',
    slot: 'all',
    source: '',
    color: ''
  })

  // Mock data - in real implementation, this would come from Bungie API
  const mockItems: SearchItem[] = [
    {
      id: '1',
      name: 'Helm of Saint-14',
      description: 'In the darkest days of the City, Saint-14 was a beacon of hope.',
      icon: '/icons/helm-saint14.png',
      type: 'armor',
      rarity: 'exotic',
      class: 'titan',
      slot: 'helmet',
      source: 'Exotic Engram',
      tags: ['exotic', 'titan', 'helmet', 'defensive']
    },
    {
      id: '2',
      name: 'Synthoceps',
      description: 'These gauntlets enhance the wearer\'s physical strength.',
      icon: '/icons/synthoceps.png',
      type: 'armor',
      rarity: 'exotic',
      class: 'titan',
      slot: 'gauntlets',
      source: 'Exotic Engram',
      tags: ['exotic', 'titan', 'gauntlets', 'melee']
    },
    {
      id: '3',
      name: 'Midnight Smith',
      description: 'A dark shader with metallic accents.',
      icon: '/icons/midnight-smith.png',
      type: 'shader',
      rarity: 'legendary',
      colors: ['#1a1a1a', '#2d2d2d', '#ff6b35'],
      source: 'Eververse',
      tags: ['dark', 'metallic', 'orange', 'legendary']
    },
    {
      id: '4',
      name: 'Calus\'s Selected',
      description: 'A regal shader from the Leviathan.',
      icon: '/icons/calus-selected.png',
      type: 'shader',
      rarity: 'legendary',
      colors: ['#ffd700', '#ffed4e', '#ffffff'],
      source: 'Leviathan Raid',
      tags: ['gold', 'royal', 'white', 'legendary']
    },
    {
      id: '5',
      name: 'Orpheus Rig',
      description: 'These boots enhance the Hunter\'s tether abilities.',
      icon: '/icons/orpheus-rig.png',
      type: 'armor',
      rarity: 'exotic',
      class: 'hunter',
      slot: 'legs',
      source: 'Exotic Engram',
      tags: ['exotic', 'hunter', 'legs', 'void']
    },
    {
      id: '6',
      name: 'Nezarec\'s Sin',
      description: 'A helmet that feeds on the power of the void.',
      icon: '/icons/nezarec-sin.png',
      type: 'armor',
      rarity: 'exotic',
      class: 'warlock',
      slot: 'helmet',
      source: 'Exotic Engram',
      tags: ['exotic', 'warlock', 'helmet', 'void']
    }
  ]

  const filteredResults = useMemo(() => {
    return mockItems.filter(item => {
      // Text search
      const matchesSearch = searchQuery === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      // Type filter
      const matchesType = filters.type === 'all' || item.type === filters.type

      // Class filter
      const matchesClass = filters.class === 'all' || item.class === filters.class

      // Rarity filter
      const matchesRarity = filters.rarity === 'all' || item.rarity === filters.rarity

      // Slot filter
      const matchesSlot = filters.slot === 'all' || item.slot === filters.slot

      // Source filter
      const matchesSource = filters.source === '' || 
        (item.source && item.source.toLowerCase().includes(filters.source.toLowerCase()))

      // Color filter (for shaders)
      const matchesColor = filters.color === '' || 
        (item.colors && item.colors.some(color => 
          color.toLowerCase().includes(filters.color.toLowerCase())
        ))

      return matchesSearch && matchesType && matchesClass && 
             matchesRarity && matchesSlot && matchesSource && matchesColor
    })
  }, [mockItems, searchQuery, filters])

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const clearFilters = () => {
    setFilters({
      type: 'all',
      class: 'all',
      rarity: 'all',
      slot: 'all',
      source: '',
      color: ''
    })
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400'
      case 'uncommon': return 'text-green-400'
      case 'rare': return 'text-blue-400'
      case 'legendary': return 'text-purple-400'
      case 'exotic': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  const getClassIcon = (classType?: string) => {
    switch (classType) {
      case 'titan': return <Shield className="w-4 h-4 text-blue-400" />
      case 'hunter': return <Zap className="w-4 h-4 text-green-400" />
      case 'warlock': return <Crown className="w-4 h-4 text-purple-400" />
      default: return null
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
              Search Engine
            </span>
          </h2>
          <p className="text-xl text-slate-300">Discover armor pieces and shaders</p>
        </motion.div>

        {/* Search Bar */}
        <div className="destiny-card p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search armor pieces, shaders, or tags..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="destiny-input w-full pl-10 pr-4 text-lg"
              />
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`destiny-button flex items-center space-x-2 ${
                  showFilters ? 'bg-destiny-gold text-destiny-dark' : ''
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="destiny-card px-4 py-2 text-slate-300 hover:text-white transition-colors duration-300"
              >
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 pt-6 border-t border-slate-700"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    className="destiny-input w-full"
                  >
                    <option value="all">All Items</option>
                    <option value="armor">Armor</option>
                    <option value="shader">Shaders</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Class</label>
                  <select
                    value={filters.class}
                    onChange={(e) => handleFilterChange('class', e.target.value)}
                    className="destiny-input w-full"
                  >
                    <option value="all">All Classes</option>
                    <option value="titan">Titan</option>
                    <option value="hunter">Hunter</option>
                    <option value="warlock">Warlock</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Rarity</label>
                  <select
                    value={filters.rarity}
                    onChange={(e) => handleFilterChange('rarity', e.target.value)}
                    className="destiny-input w-full"
                  >
                    <option value="all">All Rarities</option>
                    <option value="common">Common</option>
                    <option value="uncommon">Uncommon</option>
                    <option value="rare">Rare</option>
                    <option value="legendary">Legendary</option>
                    <option value="exotic">Exotic</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Slot</label>
                  <select
                    value={filters.slot}
                    onChange={(e) => handleFilterChange('slot', e.target.value)}
                    className="destiny-input w-full"
                  >
                    <option value="all">All Slots</option>
                    <option value="helmet">Helmet</option>
                    <option value="gauntlets">Gauntlets</option>
                    <option value="chest">Chest</option>
                    <option value="legs">Legs</option>
                    <option value="class">Class Item</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Source</label>
                  <input
                    type="text"
                    placeholder="e.g., Raid, Eververse"
                    value={filters.source}
                    onChange={(e) => handleFilterChange('source', e.target.value)}
                    className="destiny-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Color</label>
                  <input
                    type="text"
                    placeholder="e.g., gold, dark, blue"
                    value={filters.color}
                    onChange={(e) => handleFilterChange('color', e.target.value)}
                    className="destiny-input w-full"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={clearFilters}
                  className="destiny-card px-4 py-2 text-slate-300 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                >
                  <X className="w-4 h-4" />
                  <span>Clear Filters</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-slate-300">
            {isLoading ? (
              <span>Searching...</span>
            ) : (
              <span>{filteredResults.length} items found</span>
            )}
          </div>
        </div>

        {/* Results Grid/List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="destiny-card p-6 animate-pulse">
                <div className="w-full h-32 bg-slate-700 rounded-lg mb-4" />
                <div className="h-4 bg-slate-700 rounded mb-2" />
                <div className="h-3 bg-slate-700 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResults.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="destiny-card overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="relative h-32 bg-gradient-to-br from-slate-700 to-slate-800">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getRarityColor(item.rarity)} bg-slate-800/80`}>
                      {item.rarity.toUpperCase()}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    {item.type === 'shader' ? (
                      <Palette className="w-5 h-5 text-destiny-gold" />
                    ) : (
                      getClassIcon(item.class)
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-sm line-clamp-2">{item.name}</h3>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-slate-300 text-sm line-clamp-2 mb-3">{item.description}</p>
                  
                  {item.type === 'shader' && item.colors && (
                    <div className="flex space-x-1 mb-3">
                      {item.colors.map((color, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {item.source && (
                    <div className="mt-2 text-xs text-slate-400">
                      Source: {item.source}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredResults.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="destiny-card p-4 hover:bg-slate-700/50 transition-colors duration-300 cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                    {item.type === 'shader' ? (
                      <Palette className="w-8 h-8 text-destiny-gold" />
                    ) : (
                      getClassIcon(item.class)
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-white font-semibold">{item.name}</h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getRarityColor(item.rarity)} bg-slate-800/80`}>
                        {item.rarity.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-right">
                    {item.source && (
                      <div className="text-slate-400 text-sm mb-1">{item.source}</div>
                    )}
                    {item.type === 'shader' && item.colors && (
                      <div className="flex space-x-1 justify-end">
                        {item.colors.map((color, i) => (
                          <div
                            key={i}
                            className="w-3 h-3 rounded"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {filteredResults.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-400 mb-2">No items found</h3>
            <p className="text-slate-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </section>
  )
}
