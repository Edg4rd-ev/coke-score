'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function AddEntryForm({ userId }: { userId: string }) {
  const [amount, setAmount] = useState(1)
  const router = useRouter()

  async function handleAdd() {
    await fetch('/api/entries', {
      method: 'POST',
      body: JSON.stringify({ userId, amount }),
    })

    router.refresh()
  }

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <button onClick={handleAdd}>🥤 Adicionar</button>
    </div>
  )
}
