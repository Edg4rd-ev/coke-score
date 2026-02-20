import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

type Params = {
  params: {
    id: string
  }
}

export async function GET(_: Request, { params }: Params) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: {
      stats: true,
      cokeEntries: true,
    },
  })

  if (!user) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(user)
}

export async function DELETE(_: Request, { params }: Params) {
  await prisma.user.delete({
    where: { id: params.id },
  })

  return NextResponse.json({ success: true })
}
