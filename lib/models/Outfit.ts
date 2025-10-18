import mongoose, { Document, Schema } from 'mongoose'

export interface IOutfit extends Document {
  _id: string
  title: string
  description: string
  author: mongoose.Types.ObjectId
  guardianClass: 'titan' | 'hunter' | 'warlock'
  armorPieces: {
    helmet?: {
      itemHash: number
      name: string
      icon: string
      rarity: string
    }
    gauntlets?: {
      itemHash: number
      name: string
      icon: string
      rarity: string
    }
    chest?: {
      itemHash: number
      name: string
      icon: string
      rarity: string
    }
    legs?: {
      itemHash: number
      name: string
      icon: string
      rarity: string
    }
    classItem?: {
      itemHash: number
      name: string
      icon: string
      rarity: string
    }
  }
  shaders: {
    helmet?: {
      itemHash: number
      name: string
      icon: string
      colors: string[]
    }
    gauntlets?: {
      itemHash: number
      name: string
      icon: string
      colors: string[]
    }
    chest?: {
      itemHash: number
      name: string
      icon: string
      colors: string[]
    }
    legs?: {
      itemHash: number
      name: string
      icon: string
      colors: string[]
    }
    classItem?: {
      itemHash: number
      name: string
      icon: string
      colors: string[]
    }
  }
  image?: string
  tags: string[]
  votes: {
    up: number
    down: number
    total: number
  }
  averageRating: number
  dripScore: number
  views: number
  isPublic: boolean
  isFeatured: boolean
  weeklyTheme?: mongoose.Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const OutfitSchema = new Schema<IOutfit>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  guardianClass: {
    type: String,
    enum: ['titan', 'hunter', 'warlock'],
    required: true
  },
  armorPieces: {
    helmet: {
      itemHash: Number,
      name: String,
      icon: String,
      rarity: String
    },
    gauntlets: {
      itemHash: Number,
      name: String,
      icon: String,
      rarity: String
    },
    chest: {
      itemHash: Number,
      name: String,
      icon: String,
      rarity: String
    },
    legs: {
      itemHash: Number,
      name: String,
      icon: String,
      rarity: String
    },
    classItem: {
      itemHash: Number,
      name: String,
      icon: String,
      rarity: String
    }
  },
  shaders: {
    helmet: {
      itemHash: Number,
      name: String,
      icon: String,
      colors: [String]
    },
    gauntlets: {
      itemHash: Number,
      name: String,
      icon: String,
      colors: [String]
    },
    chest: {
      itemHash: Number,
      name: String,
      icon: String,
      colors: [String]
    },
    legs: {
      itemHash: Number,
      name: String,
      icon: String,
      colors: [String]
    },
    classItem: {
      itemHash: Number,
      name: String,
      icon: String,
      colors: [String]
    }
  },
  image: {
    type: String,
    default: null
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  votes: {
    up: {
      type: Number,
      default: 0
    },
    down: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      default: 0
    }
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  dripScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  views: {
    type: Number,
    default: 0
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  weeklyTheme: {
    type: Schema.Types.ObjectId,
    ref: 'WeeklyTheme',
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
})

// Indexes
OutfitSchema.index({ author: 1 })
OutfitSchema.index({ guardianClass: 1 })
OutfitSchema.index({ tags: 1 })
OutfitSchema.index({ averageRating: -1 })
OutfitSchema.index({ dripScore: -1 })
OutfitSchema.index({ createdAt: -1 })
OutfitSchema.index({ isPublic: 1 })
OutfitSchema.index({ isFeatured: 1 })
OutfitSchema.index({ weeklyTheme: 1 })

// Text search index
OutfitSchema.index({
  title: 'text',
  description: 'text',
  tags: 'text'
})

// Virtual for total votes
OutfitSchema.virtual('totalVotes').get(function() {
  return this.votes.up + this.votes.down
})

// Method to calculate average rating
OutfitSchema.methods.calculateAverageRating = function() {
  const totalVotes = this.votes.up + this.votes.down
  if (totalVotes === 0) {
    this.averageRating = 0
  } else {
    this.averageRating = Math.round((this.votes.up / totalVotes) * 100)
  }
  this.dripScore = this.averageRating
  return this.save()
}

// Method to add vote
OutfitSchema.methods.addVote = function(voteType: 'up' | 'down') {
  this.votes[voteType] += 1
  this.votes.total = this.votes.up + this.votes.down
  return this.calculateAverageRating()
}

// Method to remove vote
OutfitSchema.methods.removeVote = function(voteType: 'up' | 'down') {
  if (this.votes[voteType] > 0) {
    this.votes[voteType] -= 1
    this.votes.total = this.votes.up + this.votes.down
    return this.calculateAverageRating()
  }
  return Promise.resolve(this)
}

// Method to increment views
OutfitSchema.methods.incrementViews = function() {
  this.views += 1
  return this.save()
}

// Pre-save middleware
OutfitSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.Outfit || mongoose.model<IOutfit>('Outfit', OutfitSchema)
