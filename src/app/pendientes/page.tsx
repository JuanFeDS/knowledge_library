import { StarField } from '@/components/StarField'
import { NavBar } from '@/components/NavBar'
import { PendingTopicRow } from '@/components/PendingTopicRow'
import { noteRepository } from '@/infrastructure/repositories'
import { getAllPending } from '@/application/usecases/get-all-pending'

export default async function PendientesPage() {
  const pending = await getAllPending(noteRepository)

  return (
    <div className="relative min-h-screen">
      <StarField />
      <NavBar />
      <main className="relative z-10 max-w-3xl mx-auto px-6 pt-28 pb-24">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white/90 mb-2">Pendientes</h1>
          <p className="text-white/35 text-sm">
            {pending.length === 0
              ? 'No hay temas pendientes'
              : `${pending.length} ${pending.length === 1 ? 'tema marcado' : 'temas marcados'} con [[doble corchete]]`}
          </p>
        </div>

        {pending.length === 0 ? (
          <div className="text-center py-20 text-white/25 text-sm">
            <p className="mb-2">Todavía no hay temas pendientes.</p>
            <p>Usa <code className="text-[#7c83fd]/60">[[Nombre del tema]]</code> en cualquier nota para marcar un tema.</p>
          </div>
        ) : (
          <div className="rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden px-6">
            {pending.map((item, i) => (
              <PendingTopicRow key={`${item.sourceSlug}-${i}`} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
