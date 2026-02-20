import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

function getMonthKey() {
  return new Date().toISOString().slice(0, 7)
}

export async function GET() {
  try {
    const month = getMonthKey()

    const users = await prisma.user.findMany({
      include: {
        stats: true,
      },
    })

    const ranking = users
      .map((u) => ({
        id: u.id,
        name: u.name,
        avatarUrl: u.avatarUrl,
        total: u.stats?.totalCokeCount ?? 0,
        monthly:
          u.stats?.currentMonth === month ? u.stats.monthlyCount : 0,
      }))
      .sort((a, b) => b.total - a.total)

    return NextResponse.json(ranking)
  } catch (error) {
    console.error('Ranking API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ranking' },
      { status: 500 }
    )
  }
}