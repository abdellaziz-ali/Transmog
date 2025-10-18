import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Outfit from '@/lib/models/Outfit'
import Vote from '@/lib/models/Vote'
import User from '@/lib/models/User'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params
    const body = await request.json()
    const { userId, voteType } = body

    // Validate required fields
    if (!userId || !voteType || !['up', 'down'].includes(voteType)) {
      return NextResponse.json(
        { error: 'Invalid request data' },
        { status: 400 }
      )
    }

    // Check if outfit exists
    const outfit = await Outfit.findById(id)
    if (!outfit) {
      return NextResponse.json(
        { error: 'Outfit not found' },
        { status: 404 }
      )
    }

    // Check if user exists
    const user = await User.findById(userId)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Check if user already voted
    const existingVote = await Vote.findOne({ user: userId, outfit: id })

    if (existingVote) {
      // If same vote type, remove the vote
      if (existingVote.voteType === voteType) {
        await existingVote.deleteOne()
        
        // Update outfit vote counts
        if (voteType === 'up') {
          outfit.votes.up -= 1
        } else {
          outfit.votes.down -= 1
        }
        outfit.votes.total = outfit.votes.up + outfit.votes.down
        await outfit.calculateAverageRating()

        return NextResponse.json({
          message: 'Vote removed',
          voteType: null,
          votes: outfit.votes
        })
      } else {
        // Change vote type
        const oldVoteType = existingVote.voteType
        existingVote.voteType = voteType
        await existingVote.save()

        // Update outfit vote counts
        if (oldVoteType === 'up') {
          outfit.votes.up -= 1
          outfit.votes.down += 1
        } else {
          outfit.votes.down -= 1
          outfit.votes.up += 1
        }
        outfit.votes.total = outfit.votes.up + outfit.votes.down
        await outfit.calculateAverageRating()

        return NextResponse.json({
          message: 'Vote changed',
          voteType,
          votes: outfit.votes
        })
      }
    } else {
      // Create new vote
      const vote = new Vote({
        user: userId,
        outfit: id,
        voteType
      })
      await vote.save()

      // Update outfit vote counts
      if (voteType === 'up') {
        outfit.votes.up += 1
      } else {
        outfit.votes.down += 1
      }
      outfit.votes.total = outfit.votes.up + outfit.votes.down
      await outfit.calculateAverageRating()

      // Update user's vote count
      user.totalVotes += 1
      await user.save()

      return NextResponse.json({
        message: 'Vote added',
        voteType,
        votes: outfit.votes
      })
    }
  } catch (error) {
    console.error('Error voting on outfit:', error)
    return NextResponse.json(
      { error: 'Failed to vote on outfit' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    // Get outfit with vote counts
    const outfit = await Outfit.findById(id)
    if (!outfit) {
      return NextResponse.json(
        { error: 'Outfit not found' },
        { status: 404 }
      )
    }

    let userVote = null
    if (userId) {
      const vote = await Vote.findOne({ user: userId, outfit: id })
      userVote = vote ? vote.voteType : null
    }

    return NextResponse.json({
      votes: outfit.votes,
      userVote
    })
  } catch (error) {
    console.error('Error fetching outfit votes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch outfit votes' },
      { status: 500 }
    )
  }
}
