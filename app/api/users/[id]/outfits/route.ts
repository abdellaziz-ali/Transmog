import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Outfit from '@/lib/models/Outfit'
import User from '@/lib/models/User'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const sort = searchParams.get('sort') || 'createdAt'
    const order = searchParams.get('order') || 'desc'

    const skip = (page - 1) * limit

    // Verify user exists
    const user = await User.findById(id)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Build sort object
    const sortObj: any = {}
    sortObj[sort] = order === 'desc' ? -1 : 1

    const outfits = await Outfit.find({ author: id })
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Outfit.countDocuments({ author: id })

    return NextResponse.json({
      outfits,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching user outfits:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user outfits' },
      { status: 500 }
    )
  }
}
