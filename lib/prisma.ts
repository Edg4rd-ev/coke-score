import { PrismaClient, user } from '@prisma/client'

const globalForPrisma = globalThis as {
  prisma?: PrismaClient
}

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production')
  globalForPrisma.prisma = prisma


export type RankingUser =
  Pick<user, 'id' | 'name' | 'avatarUrl'> & {
    total: number
    monthly: number
  }
