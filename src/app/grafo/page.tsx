import { NavBar } from '@/components/NavBar'
import { GraphView } from '@/components/GraphView'
import { noteRepository } from '@/infrastructure/repositories'
import { getGraphData } from '@/application/usecases/get-graph-data'

export default async function GrafoPage() {
  const data = await getGraphData(noteRepository)

  return (
    <div className="relative flex flex-col" style={{ height: '100dvh' }}>
      <NavBar />
      <div className="flex-1 pt-16 overflow-hidden">
        <GraphView data={data} />
      </div>
    </div>
  )
}
