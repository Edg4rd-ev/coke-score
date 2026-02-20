import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  const users = await prisma.user.findMany({
    include: {
      stats: true,
    },
    orderBy: {
      createdAt: 'asc',
    },
  })

  return NextResponse.json(users)
}

export async function POST(req: NextRequest) {
  const body = await req.json()

  const { name, avatarUrl } = body

  if (!name) {
    return NextResponse.json(
      { error: 'name is required' },
      { status: 400 }
    )
  }

  const user = await prisma.user.create({
    data: {
      name,
      avatarUrl,
      stats: {
        create: {
          currentMonth: new Date().toISOString().slice(0, 7), // 2026-01
        },
      },
    },
    include: {
      stats: true,
    },
  })

  return NextResponse.json(user, { status: 201 })
}
