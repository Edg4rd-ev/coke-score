'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function NewUserPage() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!name.trim()) return

    setLoading(true)

    await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    })

    router.push('/users')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-zinc-950 via-zinc-900 to-zinc-950 p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-semibold text-white">
            Novo usuário
          </h1>

          <Link
            href="/users"
            className="text-sm text-zinc-400 hover:text-white transition"
          >
            Voltar
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome do usuário"
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-white/30 focus:bg-white/10 transition"
          />

          <button
            disabled={loading}
            className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 py-3 font-medium text-white transition disabled:opacity-40"
          >
            {loading ? 'Criando...' : 'Criar usuário'}
          </button>
        </form>
      </div>
    </main>
  )
}
