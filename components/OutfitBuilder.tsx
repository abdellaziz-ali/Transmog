'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Shield, 
  Zap, 
  Crown, 
  Shirt, 
  Footprints, 
  Star,
  Palette,
  Download,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react'

interface ArmorPiece {
  id: string
  name: string
  icon: string
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary' | 'exotic'
  class: 'titan' | 'hunter' | 'warlock'
  slot: 'helmet' | 'gauntlets' | 'chest' | 'legs' | 'class'
}

interface Shader {
  id: string
  name: string
  icon: string
  colors: string[]
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary' | 'exotic'
}

interface Outfit {
  class: 'titan' | 'hunter' | 'warlock'
  helmet?: ArmorPiece
  gauntlets?: ArmorPiece
  chest?: ArmorPiece
  legs?: ArmorPiece
  classItem?: ArmorPiece
  shaders: {
    helmet?: Shader
    gauntlets?: Shader
    chest?: Shader
    legs?: Shader
    classItem?: Shader
  }
}

export default function OutfitBuilder() {
  const [selectedClass, setSelectedClass] = useState<'titan' | 'hunter' | 'warlock'>('titan')
  const [outfit, setOutfit] = useState<Outfit>({
    class: 'titan',
    shaders: {}
  })
  const [activeSlot, setActiveSlot] = useState<string>('helmet')
  const [showShaders, setShowShaders] = useState(false)
  const [is3D, setIs3D] = useState(false)

  const armorSlots = [
    { id: 'helmet', name: 'Helmet', icon: Shield, color: 'from-blue-500 to-blue-600' },
    { id: 'gauntlets', name: 'Gauntlets', icon: Zap, color: 'from-green-500 to-green-600' },
    { id: 'chest', name: 'Chest', icon: Shirt, color: 'from-red-500 to-red-600' },
    { id: 'legs', name: 'Legs', icon: Footprints, color: 'from-purple-500 to-purple-600' },
    { id: 'class', name: 'Class Item', icon: Crown, color: 'from-yellow-500 to-yellow-600' },
  ]

  const classes = [
    { id: 'titan', name: 'Titan', icon: Shield, color: 'from-blue-500 to-blue-700' },
    { id: 'hunter', name: 'Hunter', icon: Zap, color: 'from-green-500 to-green-700' },
    { id: 'warlock', name: 'Warlock', icon: Crown, color: 'from-purple-500 to-purple-700' },
  ]

  // Mock data - in real implementation, this would come from Bungie API
  const mockArmor: ArmorPiece[] = [
    {
      id: '1',
      name: 'Helm of Saint-14',
      icon: '/icons/helm-saint14.png',
      rarity: 'exotic',
      class: 'titan',
      slot: 'helmet'
    },
    {
      id: '2',
      name: 'Synthoceps',
      icon: '/icons/synthoceps.png',
      rarity: 'exotic',
      class: 'titan',
      slot: 'gauntlets'
    }
  ]

  const mockShaders: Shader[] = [
    {
      id: '1',
      name: 'Midnight Smith',
      icon: '/icons/midnight-smith.png',
      colors: ['#1a1a1a', '#2d2d2d', '#ff6b35'],
      rarity: 'legendary'
    },
    {
      id: '2',
      name: 'Calus\'s Selected',
      icon: '/icons/calus-selected.png',
      colors: ['#ffd700', '#ffed4e', '#ffffff'],
      rarity: 'legendary'
    }
  ]

  const handleClassChange = (newClass: 'titan' | 'hunter' | 'warlock') => {
    setSelectedClass(newClass)
    setOutfit(prev => ({ ...prev, class: newClass }))
  }

  const handleArmorSelect = (armor: ArmorPiece) => {
    setOutfit(prev => ({
      ...prev,
      [armor.slot]: armor
    }))
  }

  const handleShaderSelect = (shader: Shader) => {
    setOutfit(prev => ({
      ...prev,
      shaders: {
        ...prev.shaders,
        [activeSlot]: shader
      }
    }))
  }

  const resetOutfit = () => {
    setOutfit({
      class: selectedClass,
      shaders: {}
    })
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
              Outfit Builder
            </span>
          </h2>
          <p className="text-xl text-slate-300">Create your perfect Guardian look</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Class Selection */}
          <div className="lg:col-span-1">
            <div className="destiny-card p-6 mb-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-destiny-gold" />
                Guardian Class
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {classes.map((cls) => {
                  const Icon = cls.icon
                  return (
                    <button
                      key={cls.id}
                      onClick={() => handleClassChange(cls.id as any)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedClass === cls.id
                          ? 'border-destiny-gold bg-destiny-gold/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 bg-gradient-to-br ${cls.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-medium">{cls.name}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Armor Slots */}
            <div className="destiny-card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-destiny-gold" />
                Armor Pieces
              </h3>
              <div className="space-y-3">
                {armorSlots.map((slot) => {
                  const Icon = slot.icon
                  const isActive = activeSlot === slot.id
                  return (
                    <button
                      key={slot.id}
                      onClick={() => setActiveSlot(slot.id)}
                      className={`w-full p-3 rounded-lg border-2 transition-all duration-300 ${
                        isActive
                          ? 'border-destiny-gold bg-destiny-gold/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 bg-gradient-to-br ${slot.color} rounded-lg flex items-center justify-center`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-white font-medium">{slot.name}</span>
                        </div>
                        {outfit[slot.id as keyof Outfit] && (
                          <div className="w-6 h-6 bg-destiny-gold rounded-full flex items-center justify-center">
                            <Star className="w-3 h-3 text-destiny-dark" />
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Guardian Preview */}
          <div className="lg:col-span-1">
            <div className="destiny-card p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <Eye className="w-5 h-5 mr-2 text-destiny-gold" />
                  Preview
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setIs3D(!is3D)}
                    className="destiny-button text-sm px-4 py-2"
                  >
                    {is3D ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {is3D ? '2D' : '3D'}
                  </button>
                </div>
              </div>
              
              <div className="flex-1 flex items-center justify-center min-h-[400px] bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg border border-destiny-gold/20">
                {is3D ? (
                  <div className="text-center text-slate-400">
                    <div className="w-32 h-32 bg-gradient-to-br from-destiny-gold to-yellow-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Shield className="w-16 h-16 text-destiny-dark" />
                    </div>
                    <p>3D Preview Coming Soon</p>
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <div className="w-32 h-32 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Shield className="w-16 h-16 text-slate-500" />
                    </div>
                    <p>Guardian Preview</p>
                    <p className="text-sm mt-2">Select armor pieces to see your Guardian</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex space-x-2">
                <button
                  onClick={resetOutfit}
                  className="flex-1 destiny-card py-2 text-slate-300 hover:text-white transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
                <button className="destiny-button flex-1 flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* Shader Selection */}
          <div className="lg:col-span-1">
            <div className="destiny-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-destiny-gold" />
                  Shaders
                </h3>
                <button
                  onClick={() => setShowShaders(!showShaders)}
                  className="destiny-button text-sm px-4 py-2"
                >
                  {showShaders ? 'Hide' : 'Show'} Shaders
                </button>
              </div>

              {showShaders && (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {mockShaders.map((shader) => (
                    <button
                      key={shader.id}
                      onClick={() => handleShaderSelect(shader)}
                      className="w-full p-3 rounded-lg border border-slate-600 hover:border-destiny-gold transition-colors duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg flex space-x-1">
                          {shader.colors.map((color, index) => (
                            <div
                              key={index}
                              className="flex-1 rounded"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-white font-medium">{shader.name}</p>
                          <p className="text-slate-400 text-sm capitalize">{shader.rarity}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {!showShaders && (
                <div className="text-center text-slate-400 py-8">
                  <Palette className="w-12 h-12 mx-auto mb-4 text-slate-600" />
                  <p>Click "Show Shaders" to browse available shaders</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
