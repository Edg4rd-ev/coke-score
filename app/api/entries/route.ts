import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

function getMonthKey() {
  return new Date().toISOString().slice(0, 7) // 2026-01
}

export async function POST(req: NextRequest) {
  const { userId, amount = 1, type, evidenceUrl } = await req.json()

  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 })
  }

  const month = getMonthKey()

  const result = await prisma.$transaction(async (tx) => {
    // cria entry
    const entry = await tx.coke_entry.create({
      data: {
        userId,
        amount,
        type,
        evidenceUrl,
        month,
      },
    })

    // atualiza stats
    await tx.user_stats.update({
      where: { userId },
      data: {
        totalCokeCount: { increment: amount },
        monthlyCount: { increment: amount },
        currentMonth: month,
      },
    })

    return entry
  })

  return NextResponse.json(result, { status: 201 })
}
