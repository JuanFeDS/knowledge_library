'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import type { GraphData, GraphNode } from '@/domain/note'

const ForceGraph2D = dynamic(() => import('react-force-graph').then(m => m.ForceGraph2D), {
  ssr: false,
})

const CATEGORY_COLORS: Record<string, string> = {
  'Machine Learning': '#7c83fd',
  'Estadística':      '#a78bfa',
  'Ingeniería de Datos': '#38bdf8',
  'Python':           '#34d399',
  'General':          '#94a3b8',
}

function categoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? '#94a3b8'
}

interface NodeObj extends GraphNode {
  x?: number
  y?: number
}

export function GraphView({ data }: { data: GraphData }) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [hovered, setHovered] = useState<NodeObj | null>(null)
  const [selected, setSelected] = useState<NodeObj | null>(null)

  useEffect(() => {
    function measure() {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        })
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const paintNode = useCallback((node: NodeObj, ctx: CanvasRenderingContext2D) => {
    const isActive = hovered?.id === node.id || selected?.id === node.id
    const color = categoryColor(node.category)
    const r = isActive ? 9 : 6

    // glow
    if (isActive) {
      ctx.beginPath()
      ctx.arc(node.x ?? 0, node.y ?? 0, r + 6, 0, 2 * Math.PI)
      ctx.fillStyle = color + '30'
      ctx.fill()
    }

    // node circle
    ctx.beginPath()
    ctx.arc(node.x ?? 0, node.y ?? 0, r, 0, 2 * Math.PI)
    ctx.fillStyle = isActive ? color : color + 'bb'
    ctx.fill()
    ctx.strokeStyle = color
    ctx.lineWidth = isActive ? 2 : 1
    ctx.stroke()

    // label
    if (isActive || data.nodes.length < 20) {
      ctx.font = `${isActive ? 600 : 400} ${isActive ? 11 : 10}px Inter, sans-serif`
      ctx.fillStyle = isActive ? '#e8eaf6' : '#9097be'
      ctx.textAlign = 'center'
      ctx.fillText(node.title, node.x ?? 0, (node.y ?? 0) + r + 10)
    }
  }, [hovered, selected, data.nodes.length])

  const active = selected ?? hovered

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <ForceGraph2D
        width={dimensions.width}
        height={dimensions.height}
        graphData={data}
        backgroundColor="#050810"
        nodeCanvasObject={paintNode as never}
        nodeCanvasObjectMode={() => 'replace'}
        nodeLabel={() => ''}
        linkColor={() => 'rgba(124,131,253,0.18)'}
        linkWidth={1.2}
        linkDirectionalParticles={2}
        linkDirectionalParticleWidth={1.5}
        linkDirectionalParticleColor={() => 'rgba(124,131,253,0.5)'}
        onNodeHover={(node) => setHovered(node as NodeObj | null)}
        onNodeClick={(node) => {
          const n = node as NodeObj
          if (selected?.id === n.id) {
            router.push(`/notas/${n.id}`)
          } else {
            setSelected(n)
          }
        }}
        onBackgroundClick={() => setSelected(null)}
        cooldownTicks={120}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
      />

      {/* Tooltip / info panel */}
      {active && (
        <div className="absolute bottom-6 left-6 max-w-xs pointer-events-none">
          <div
            className="rounded-xl border px-4 py-3"
            style={{
              background: 'rgba(10,13,30,0.85)',
              backdropFilter: 'blur(12px)',
              borderColor: categoryColor(active.category) + '40',
              boxShadow: `0 0 24px ${categoryColor(active.category)}18`,
            }}
          >
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: categoryColor(active.category) }}
            >
              {active.category}
            </span>
            <p className="text-sm font-medium text-white/90 mt-1 leading-snug">{active.title}</p>
            {active.summary && (
              <p className="text-xs text-white/45 mt-1.5 leading-relaxed">{active.summary}</p>
            )}
            {selected?.id === active.id && (
              <p className="text-xs text-white/30 mt-2">Clic de nuevo para abrir →</p>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute top-6 right-6 flex flex-col gap-1.5 pointer-events-none">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-xs text-white/40">{cat}</span>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="absolute bottom-6 right-6 text-xs text-white/20 text-right pointer-events-none">
        <p>Hover para ver detalles</p>
        <p>Clic para seleccionar · doble clic para abrir</p>
      </div>
    </div>
  )
}
