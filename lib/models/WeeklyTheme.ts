import mongoose, { Document, Schema, Model } from 'mongoose'

export interface IWeeklyTheme extends Document {
  _id: string
  title: string
  description: string
  image?: string
  startDate: Date
  endDate: Date
  isActive: boolean
  requirements: string[]
  prizes: {
    first: string
    second: string
    third: string
    participation: string
  }
  tags: string[]
  submissions: mongoose.Types.ObjectId[]
  participants: mongoose.Types.ObjectId[]
  winners: {
    first?: mongoose.Types.ObjectId
    second?: mongoose.Types.ObjectId
    third?: mongoose.Types.ObjectId
  }
  createdAt: Date
  updatedAt: Date
}

const WeeklyThemeSchema = new Schema<IWeeklyTheme>({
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
  image: {
    type: String,
    default: null
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  },
  requirements: [{
    type: String,
    trim: true,
    maxlength: 200
  }],
  prizes: {
    first: {
      type: String,
      required: true,
      trim: true
    },
    second: {
      type: String,
      required: true,
      trim: true
    },
    third: {
      type: String,
      required: true,
      trim: true
    },
    participation: {
      type: String,
      required: true,
      trim: true
    }
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  submissions: [{
    type: Schema.Types.ObjectId,
    ref: 'Outfit'
  }],
  participants: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  winners: {
    first: {
      type: Schema.Types.ObjectId,
      ref: 'Outfit',
      default: null
    },
    second: {
      type: Schema.Types.ObjectId,
      ref: 'Outfit',
      default: null
    },
    third: {
      type: Schema.Types.ObjectId,
      ref: 'Outfit',
      default: null
    }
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
WeeklyThemeSchema.index({ isActive: 1 })
WeeklyThemeSchema.index({ startDate: 1 })
WeeklyThemeSchema.index({ endDate: 1 })
WeeklyThemeSchema.index({ tags: 1 })

// Virtual for submission count
WeeklyThemeSchema.virtual('submissionCount').get(function() {
  return this.submissions.length
})

// Virtual for participant count
WeeklyThemeSchema.virtual('participantCount').get(function() {
  return this.participants.length
})

// Virtual for time remaining
WeeklyThemeSchema.virtual('timeRemaining').get(function() {
  const now = new Date()
  const end = new Date(this.endDate)
  const diff = end.getTime() - now.getTime()
  
  if (diff <= 0) return 'Ended'
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  
  return `${days}d ${hours}h left`
})

// Method to check if theme is active
WeeklyThemeSchema.methods.isCurrentlyActive = function() {
  const now = new Date()
  return now >= this.startDate && now <= this.endDate && this.isActive
}

// Method to end theme
WeeklyThemeSchema.methods.endTheme = function() {
  this.isActive = false
  return this.save()
}

// Method to add submission
WeeklyThemeSchema.methods.addSubmission = function(outfitId: mongoose.Types.ObjectId, userId: mongoose.Types.ObjectId) {
  if (!this.submissions.includes(outfitId)) {
    this.submissions.push(outfitId)
  }
  if (!this.participants.includes(userId)) {
    this.participants.push(userId)
  }
  return this.save()
}

// Method to set winners
WeeklyThemeSchema.methods.setWinners = function(first: mongoose.Types.ObjectId, second: mongoose.Types.ObjectId, third: mongoose.Types.ObjectId) {
  this.winners.first = first
  this.winners.second = second
  this.winners.third = third
  return this.save()
}

// Static methods
WeeklyThemeSchema.statics.getActiveTheme = function() {
  const now = new Date()
  return this.findOne({
    isActive: true,
    startDate: { $lte: now },
    endDate: { $gte: now }
  })
}

WeeklyThemeSchema.statics.getUpcomingThemes = function() {
  const now = new Date()
  return this.find({
    startDate: { $gt: now },
    isActive: false
  }).sort({ startDate: 1 })
}

WeeklyThemeSchema.statics.getPastThemes = function() {
  const now = new Date()
  return this.find({
    endDate: { $lt: now },
    isActive: false
  }).sort({ endDate: -1 })
}

// Pre-save middleware
WeeklyThemeSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export interface IWeeklyThemeModel extends Model<IWeeklyTheme> {
  getActiveTheme(): Promise<IWeeklyTheme | null>
  getUpcomingThemes(): Promise<IWeeklyTheme[]>
  getPastThemes(): Promise<IWeeklyTheme[]>
}

export default mongoose.models.WeeklyTheme || mongoose.model<IWeeklyTheme, IWeeklyThemeModel>('WeeklyTheme', WeeklyThemeSchema)
