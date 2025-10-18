import mongoose, { Document, Schema } from 'mongoose'

export interface IUser extends Document {
  _id: string
  bungieId?: string
  bungieMembershipId?: string
  bungieMembershipType?: number
  username: string
  email: string
  password: string
  avatar?: string
  bio?: string
  verified: boolean
  dripRating: number
  totalSubmissions: number
  totalVotes: number
  joinedAt: Date
  lastActiveAt: Date
  preferences: {
    theme: 'light' | 'dark'
    notifications: {
      email: boolean
      push: boolean
      weeklyThemes: boolean
      newVotes: boolean
    }
  }
  socialLinks: {
    twitter?: string
    youtube?: string
    twitch?: string
  }
  achievements: string[]
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new Schema<IUser>({
  bungieId: {
    type: String,
    unique: true,
    sparse: true
  },
  bungieMembershipId: {
    type: String,
    unique: true,
    sparse: true
  },
  bungieMembershipType: {
    type: Number
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500,
    default: ''
  },
  verified: {
    type: Boolean,
    default: false
  },
  dripRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  totalSubmissions: {
    type: Number,
    default: 0
  },
  totalVotes: {
    type: Number,
    default: 0
  },
  joinedAt: {
    type: Date,
    default: Date.now
  },
  lastActiveAt: {
    type: Date,
    default: Date.now
  },
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'dark'
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      weeklyThemes: {
        type: Boolean,
        default: true
      },
      newVotes: {
        type: Boolean,
        default: true
      }
    }
  },
  socialLinks: {
    twitter: {
      type: String,
      default: null
    },
    youtube: {
      type: String,
      default: null
    },
    twitch: {
      type: String,
      default: null
    }
  },
  achievements: [{
    type: String
  }],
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
UserSchema.index({ bungieId: 1 })
UserSchema.index({ username: 1 })
UserSchema.index({ email: 1 })
UserSchema.index({ dripRating: -1 })
UserSchema.index({ totalSubmissions: -1 })

// Virtual for user's display name
UserSchema.virtual('displayName').get(function() {
  return this.username
})

// Method to update last active
UserSchema.methods.updateLastActive = function() {
  this.lastActiveAt = new Date()
  return this.save()
}

// Method to calculate drip rating
UserSchema.methods.calculateDripRating = async function() {
  const Outfit = mongoose.model('Outfit')
  const outfits = await Outfit.find({ author: this._id })
  
  if (outfits.length === 0) {
    this.dripRating = 0
    return this.save()
  }

  const totalRating = outfits.reduce((sum, outfit) => sum + outfit.averageRating, 0)
  this.dripRating = Math.round(totalRating / outfits.length)
  return this.save()
}

// Pre-save middleware
UserSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema)
