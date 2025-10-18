import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import WeeklyTheme, { IWeeklyThemeModel } from '@/lib/models/WeeklyTheme'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'active'

    let themes

    const WeeklyThemeModel = WeeklyTheme as unknown as IWeeklyThemeModel

    switch (type) {
      case 'active':
        const activeTheme = await WeeklyThemeModel.getActiveTheme()
        themes = activeTheme ? [activeTheme] : []
        break
      case 'upcoming':
        themes = await WeeklyThemeModel.getUpcomingThemes()
        break
      case 'past':
        themes = await WeeklyThemeModel.getPastThemes()
        break
      default:
        themes = await WeeklyTheme.find({}).sort({ createdAt: -1 })
    }

    return NextResponse.json(themes)
  } catch (error) {
    console.error('Error fetching themes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch themes' },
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
      startDate,
      endDate,
      requirements,
      prizes,
      tags,
      image
    } = body

    // Validate required fields
    if (!title || !description || !startDate || !endDate || !prizes) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create theme
    const theme = new WeeklyTheme({
      title,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      requirements: requirements || [],
      prizes,
      tags: tags || [],
      image: image || null,
      isActive: false
    })

    await theme.save()

    return NextResponse.json(theme, { status: 201 })
  } catch (error) {
    console.error('Error creating theme:', error)
    return NextResponse.json(
      { error: 'Failed to create theme' },
      { status: 500 }
    )
  }
}
