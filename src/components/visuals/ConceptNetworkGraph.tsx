import { useMemo, useState } from 'react'

export interface ConceptNode {
  id: string
  label: string
  sublabel?: string
  description: string
  accent?: string
}

export interface ConceptEdge {
  from: string
  to: string
  label: string
  kind?: 'influence' | 'conflict' | 'synergy'
}

export interface ConceptNetworkGraphProps {
  nodes: ConceptNode[]
  edges: ConceptEdge[]
}

/**
 * Reusable interactive Node-Link Constellation Graph for ideas, book concepts,
 * philosophical schools, literary characters, or ecosystems.
 * Uses auto-sized rounded capsule nodes so long names (e.g. "Michelangelo")
 * always fit cleanly inside with zero truncation or overflow.
 */
export function ConceptNetworkGraph({ nodes, edges }: ConceptNetworkGraphProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '')

  const positioned = useMemo(() => {
    const cx = 220
    const cy = 142
    const rx = nodes.length <= 3 ? 128 : 138
    const ry = nodes.length <= 3 ? 86 : 94
    return nodes.map((n, i) => {
      const angle = (i / Math.max(1, nodes.length)) * Math.PI * 2 - Math.PI / 2
      const pillW = Math.max(96, Math.min(156, n.label.length * 8.6 + 28))
      const pillH = 38
      return {
        ...n,
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
        pillW,
        pillH,
      }
    })
  }, [nodes])

  const posMap = useMemo(() => {
    const map = new Map<string, (typeof positioned)[number]>()
    for (const p of positioned) map.set(p.id, p)
    return map
  }, [positioned])

  const activeNode = positioned.find((n) => n.id === activeId) ?? positioned[0]
  const relatedEdges = edges.filter((e) => e.from === activeNode?.id || e.to === activeNode?.id)

  const edgeColor = (kind?: ConceptEdge['kind']) => {
    if (kind === 'conflict') return '#DC2626'
    if (kind === 'synergy') return '#15803D'
    return '#0071E3'
  }

  return (
    <div className="grid items-center gap-5 md:grid-cols-[1.1fr_1fr]">
      <svg
        viewBox="0 0 440 284"
        className="mx-auto w-full rounded-2xl bg-white ring-1 ring-black/[0.06]"
      >
        {/* Edges */}
        {edges.map((edge, idx) => {
          const from = posMap.get(edge.from)
          const to = posMap.get(edge.to)
          if (!from || !to) return null
          const isRelated = edge.from === activeNode?.id || edge.to === activeNode?.id
          return (
            <line
              key={`${edge.from}-${edge.to}-${idx}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isRelated ? edgeColor(edge.kind) : '#D1D1D6'}
              strokeWidth={isRelated ? 3.2 : 1.8}
              strokeDasharray={edge.kind === 'conflict' ? '6 5' : undefined}
              opacity={isRelated ? 0.95 : 0.45}
            />
          )
        })}

        {/* Auto-sized Capsule Nodes (zero overflow, full name always readable) */}
        {positioned.map((node) => {
          const isActive = node.id === activeNode?.id
          const isNeighbor = relatedEdges.some((e) => e.from === node.id || e.to === node.id)
          const color = node.accent ?? '#0071E3'
          const w = isActive ? node.pillW + 8 : node.pillW
          const h = isActive ? node.pillH + 4 : node.pillH

          return (
            <g
              key={node.id}
              onClick={() => setActiveId(node.id)}
              className="cursor-pointer"
            >
              <rect
                x={node.x - w / 2}
                y={node.y - h / 2}
                width={w}
                height={h}
                rx={h / 2}
                fill={isActive ? color : '#FFFFFF'}
                stroke={isActive || isNeighbor ? color : '#C7C7CC'}
                strokeWidth={isActive ? 3.5 : 2.2}
              />
              <text
                x={node.x}
                y={node.y + 4.5}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={800}
                fill={isActive ? '#FFFFFF' : '#1D1D1F'}
              >
                {node.label}
              </text>
            </g>
          )
        })}
      </svg>

      {activeNode && (
        <div className="space-y-3 rounded-2xl bg-white p-5 ring-1 ring-black/[0.06]">
          <div>
            {activeNode.sublabel && (
              <span className="text-[11px] font-extrabold text-[#0071E3] uppercase">
                {activeNode.sublabel}
              </span>
            )}
            <h4 className="font-apple-display text-lg text-[#1D1D1F]">{activeNode.label}</h4>
            <p className="mt-1 text-xs leading-relaxed font-medium text-[#515154]">
              {activeNode.description}
            </p>
          </div>

          {relatedEdges.length > 0 && (
            <div className="space-y-1.5 border-t border-black/[0.06] pt-3">
              <div className="text-[10px] font-extrabold tracking-wide text-[#86868B] uppercase">
                Verbindungen ({relatedEdges.length})
              </div>
              {relatedEdges.map((edge, idx) => {
                const otherId = edge.from === activeNode.id ? edge.to : edge.from
                const other = posMap.get(otherId)
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveId(otherId)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl bg-[#F5F5F7] px-3 py-2 text-left text-xs transition hover:bg-[#EFEFF4]"
                  >
                    <span className="font-bold text-[#1D1D1F]">{edge.label}</span>
                    <span
                      style={{ color: edgeColor(edge.kind) }}
                      className="shrink-0 font-extrabold"
                    >
                      → {other?.label ?? otherId}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
