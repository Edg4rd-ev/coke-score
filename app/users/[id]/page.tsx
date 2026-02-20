import AddEntryForm from "@/app/components/AddEntryForm"
import { coke_entry } from "@prisma/client"

async function getUser(id: string) {
  const res = await fetch(`http://localhost:3000/api/users/${id}`, {
    cache: 'no-store',
  })

  return res.json()
}

export default async function UserPage({ params }: { params: { id: string } }) {
  const user = await getUser(params.id)

  return (
    <main>
      <h1>{user.name}</h1>

      <p>Total: {user.stats.totalCokeCount}</p>
      <p>Mês: {user.stats.monthlyCount}</p>

      <AddEntryForm userId={params.id} />

      <h2>Histórico</h2>
      <ul>
        {user.cokeEntries.map((e: coke_entry) => (
          <li key={e.id}>
            +{e.amount} | {new Date(e.createdAt).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </main>
  )
}
