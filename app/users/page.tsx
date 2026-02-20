import { user } from '@prisma/client'
import Link from 'next/link'

async function getUsers(): Promise<user[]> {
  const res = await fetch('http://localhost:3000/api/users', {
    cache: 'no-store',
  })

  if (!res.ok) return []

  return res.json()
}

export default async function UsersPage() {
  const users = await getUsers()

  return (
    <main className="min-h-screen bg-linear-to-br from-zinc-900 via-zinc-950 to-black text-zinc-100 p-8 flex items-center justify-center">
      <section className="w-full max-w-3xl">
        {/* header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Usuários</h1>

          <Link
            href="/users/new"
            className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/20 transition"
          >
            Novo usuário
          </Link>
        </div>

        {/* glass card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
          {users.length === 0 && (
            <div className="p-10 text-center text-zinc-400">
              Nenhum usuário cadastrado
            </div>
          )}

          <ul className="divide-y divide-white/5">
            {users.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between p-5 hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-xs font-medium">
                    {u.name.slice(0, 1).toUpperCase()}
                  </div>

                  <div className="flex flex-col">
                    <span className="font-medium">{u.name}</span>
                    <span className="text-xs text-zinc-400">ID {u.id.slice(0, 8)}</span>
                  </div>
                </div>

                <Link
                  href={`/users/${u.id}`}
                  className="text-sm px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition"
                >
                  Ver
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}