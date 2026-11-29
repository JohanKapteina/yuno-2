import { useState } from 'react'

export interface MatrixQuadrant {
  id: 'tl' | 'tr' | 'bl' | 'br'
  title: string
  subtitle: string
  accent: string
  bg: string
  strategy: string
}

export interface MatrixItem {
  id: string
  label: string
  quadrant: 'tl' | 'tr' | 'bl' | 'br'
  reason: string
  action: string
}

export interface InteractiveMatrix2x2Props {
  xAxisLow: string
  xAxisHigh: string
  yAxisLow: string
  yAxisHigh: string
  quadrants: [MatrixQuadrant, MatrixQuadrant, MatrixQuadrant, MatrixQuadrant]
  items: MatrixItem[]
}

/**
 * Reusable interactive 2x2 Matrix (Eisenhower, Risk/Impact, Leadership, Conflict Styles, etc.).
 */
export function InteractiveMatrix2x2({
  xAxisLow,
  xAxisHigh,
  yAxisLow,
  yAxisHigh,
  quadrants,
  items,
}: InteractiveMatrix2x2Props) {
  const [selectedItemId, setSelectedItemId] = useState<string>(items[0]?.id ?? '')
  const activeItem = items.find((i) => i.id === selectedItemId) ?? items[0]
  const ordered: Array<'tl' | 'tr' | 'bl' | 'br'> = ['tl', 'tr', 'bl', 'br']

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-[11px] font-extrabold text-[#6E6E73]">
        <span>↑ {yAxisHigh}</span>
        <span>{xAxisHigh} →</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ordered.map((qid) => {
          const q = quadrants.find((x) => x.id === qid)
          if (!q) return null
          const qItems = items.filter((i) => i.quadrant === qid)
          return (
            <div
              key={qid}
              style={{ backgroundColor: q.bg, borderColor: `${q.accent}35` }}
              className="flex min-h-[148px] flex-col justify-between rounded-2xl border p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 style={{ color: q.accent }} className="text-sm font-extrabold">
                    {q.title}
                  </h4>
                  <span className="text-[10px] font-bold text-[#6E6E73]">{q.subtitle}</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-[#515154]">{q.strategy}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {qItems.map((item) => {
                  const selected = activeItem?.id === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItemId(item.id)}
                      style={selected ? { backgroundColor: q.accent } : undefined}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        selected
                          ? 'text-white shadow-xs'
                          : 'bg-white/90 text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] font-extrabold text-[#6E6E73]">
        <span>↓ {yAxisLow}</span>
        <span>← {xAxisLow}</span>
      </div>

      {activeItem && (
        <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
          <div className="text-xs font-extrabold text-[#0071E3]">Analyse: {activeItem.label}</div>
          <p className="mt-1 text-sm font-bold text-[#1D1D1F]">{activeItem.reason}</p>
          <p className="mt-1 text-xs font-medium text-[#515154]">
            <strong>Handlung:</strong> {activeItem.action}
          </p>
        </div>
      )}
    </div>
  )
}
