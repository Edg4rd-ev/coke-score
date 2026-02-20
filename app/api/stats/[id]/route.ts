import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

type Params = {
  params: { id: string }
}

export async function GET(_: Request, { params }: Params) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: {
      stats: true,
      cokeEntries: {
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!user) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  return NextResponse.json(user)
}
