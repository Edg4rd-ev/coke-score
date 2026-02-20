import { RankingUser } from '@/lib/prisma'
import Link from 'next/link'

async function getRanking(): Promise<RankingUser[]> {
  const res = await fetch('http://localhost:3000/api/ranking', {
    cache: 'no-store',
  })

  if (!res.ok) return []

  return res.json()
}

export default async function Home() {
  const ranking = await getRanking()

  return (
    <main className="min-h-screen bg-linear-to-br from-zinc-900 via-zinc-950 to-black text-zinc-100 flex items-start justify-center">
      <section className="w-full max-w-3xl">
        {/* header */}
        <div className="flex items-center justify-between mb-8 bg-white/5 p-5">
          <h1 className="text-3xl font-semibold tracking-tight">Ranking</h1>
          <Link
            href="/users"
            className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/20 transition"
          >
            Ver viciados
          </Link>
        </div>

        <div className='w-full flex items-center justify-center'>
          <div></div>
          <div></div>
        </div>

        {/* glass card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden m-8">
          {ranking.length === 0 && (
            <div className="p-10 text-center text-zinc-400">
              Nenhum usuário encontrado
            </div>
          )}

          <ul className="divide-y divide-white/5">
            {ranking.map((user, index) => (
              <li
                key={user.id}
                className="flex items-center justify-between p-5 hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-4">
                  <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 text-sm font-medium">
                    {index + 1}
                  </span>

                  <div className="flex flex-col">
                    <span className="font-medium">{user.name}</span>
                  </div>
                </div>

                <div className="flex items-center gap-8 text-sm">
                  <div className="text-right">
                    <p className="text-zinc-400">Total</p>
                    <p className="font-semibold">{user.total}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-zinc-400">Mês</p>
                    <p className="font-semibold">{user.monthly}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}