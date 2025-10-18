import mongoose, { Document, Schema } from 'mongoose'

export interface IVote extends Document {
  _id: string
  user: mongoose.Types.ObjectId
  outfit: mongoose.Types.ObjectId
  voteType: 'up' | 'down'
  createdAt: Date
  updatedAt: Date
}

const VoteSchema = new Schema<IVote>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  outfit: {
    type: Schema.Types.ObjectId,
    ref: 'Outfit',
    required: true
  },
  voteType: {
    type: String,
    enum: ['up', 'down'],
    required: true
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

// Compound index to ensure one vote per user per outfit
VoteSchema.index({ user: 1, outfit: 1 }, { unique: true })

// Indexes
VoteSchema.index({ user: 1 })
VoteSchema.index({ outfit: 1 })
VoteSchema.index({ voteType: 1 })
VoteSchema.index({ createdAt: -1 })

// Method to change vote type
VoteSchema.methods.changeVoteType = function(newVoteType: 'up' | 'down') {
  this.voteType = newVoteType
  this.updatedAt = new Date()
  return this.save()
}

// Static method to get user's vote for an outfit
VoteSchema.statics.getUserVote = function(userId: mongoose.Types.ObjectId, outfitId: mongoose.Types.ObjectId) {
  return this.findOne({ user: userId, outfit: outfitId })
}

// Static method to get vote counts for an outfit
VoteSchema.statics.getVoteCounts = function(outfitId: mongoose.Types.ObjectId) {
  return this.aggregate([
    { $match: { outfit: outfitId } },
    {
      $group: {
        _id: '$voteType',
        count: { $sum: 1 }
      }
    }
  ])
}

// Static method to get user's voting history
VoteSchema.statics.getUserVotingHistory = function(userId: mongoose.Types.ObjectId, limit: number = 50) {
  return this.find({ user: userId })
    .populate('outfit', 'title author averageRating')
    .sort({ createdAt: -1 })
    .limit(limit)
}

// Static method to get most voted outfits
VoteSchema.statics.getMostVotedOutfits = function(limit: number = 10) {
  return this.aggregate([
    {
      $group: {
        _id: '$outfit',
        upVotes: {
          $sum: { $cond: [{ $eq: ['$voteType', 'up'] }, 1, 0] }
        },
        downVotes: {
          $sum: { $cond: [{ $eq: ['$voteType', 'down'] }, 1, 0] }
        },
        totalVotes: { $sum: 1 }
      }
    },
    {
      $addFields: {
        netVotes: { $subtract: ['$upVotes', '$downVotes'] }
      }
    },
    {
      $lookup: {
        from: 'outfits',
        localField: '_id',
        foreignField: '_id',
        as: 'outfit'
      }
    },
    {
      $unwind: '$outfit'
    },
    {
      $match: {
        'outfit.isPublic': true
      }
    },
    {
      $sort: { netVotes: -1 }
    },
    {
      $limit: limit
    }
  ])
}

// Pre-save middleware
VoteSchema.pre('save', function(next) {
  this.updatedAt = new Date()
  next()
})

export default mongoose.models.Vote || mongoose.model<IVote>('Vote', VoteSchema)
