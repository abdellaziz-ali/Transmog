import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Outfit from '@/lib/models/Outfit'
import User from '@/lib/models/User'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const sort = searchParams.get('sort') || 'createdAt'
    const order = searchParams.get('order') || 'desc'
    const classFilter = searchParams.get('class')
    const tagFilter = searchParams.get('tag')
    const search = searchParams.get('search')

    const skip = (page - 1) * limit

    // Build query
    const query: any = { isPublic: true }

    if (classFilter) {
      query.guardianClass = classFilter
    }

    if (tagFilter) {
      query.tags = { $in: [tagFilter] }
    }

    if (search) {
      query.$text = { $search: search }
    }

    // Build sort object
    const sortObj: any = {}
    sortObj[sort] = order === 'desc' ? -1 : 1

    const outfits = await Outfit.find(query)
      .populate('author', 'username avatar verified')
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Outfit.countDocuments(query)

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
    console.error('Error fetching outfits:', error)
    return NextResponse.json(
      { error: 'Failed to fetch outfits' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      title,
      description,
      authorId,
      guardianClass,
      armorPieces,
      shaders,
      tags,
      weeklyThemeId
    } = body

    // Validate required fields
    if (!title || !description || !authorId || !guardianClass) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user exists
    const user = await User.findById(authorId)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Create outfit
    const outfit = new Outfit({
      title,
      description,
      author: authorId,
      guardianClass,
      armorPieces,
      shaders,
      tags: tags || [],
      weeklyTheme: weeklyThemeId || null
    })

    await outfit.save()

    // Update user's submission count
    user.totalSubmissions += 1
    await user.save()

    // Populate author data
    await outfit.populate('author', 'username avatar verified')

    return NextResponse.json(outfit, { status: 201 })
  } catch (error) {
    console.error('Error creating outfit:', error)
    return NextResponse.json(
      { error: 'Failed to create outfit' },
      { status: 500 }
    )
  }
}
