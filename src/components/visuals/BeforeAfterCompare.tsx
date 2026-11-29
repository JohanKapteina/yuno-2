import { useState } from 'react'

export interface CompareSide {
  title: string
  badge: string
  accent: string
  summary: string
  bullets: string[]
  metrics?: Array<{ label: string; value: number }>
}

export interface BeforeAfterCompareProps {
  left: CompareSide
  right: CompareSide
  sliderLabel?: string
}

/**
 * Reusable Before/After or Dialectical Perspective Split with live blend slider.
 */
export function BeforeAfterCompare({
  left,
  right,
  sliderLabel = 'Perspektiven-Regler',
}: BeforeAfterCompareProps) {
  const [balance, setBalance] = useState(50) // 0 = full left, 100 = full right
  const rightFocus = balance >= 50

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
          <button
            type="button"
            onClick={() => setBalance(0)}
            style={{ color: left.accent }}
            className="hover:underline"
          >
            {left.title}
          </button>
          <span className="text-[11px] font-bold text-[#86868B]">{sliderLabel}</span>
          <button
            type="button"
            onClick={() => setBalance(100)}
            style={{ color: right.accent }}
            className="hover:underline"
          >
            {right.title}
          </button>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={balance}
          onChange={(e) => setBalance(Number(e.target.value))}
          style={{ ['--slider-accent' as string]: rightFocus ? right.accent : left.accent }}
          className="yuno-slider w-full"
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {[
          { side: left, weight: 100 - balance },
          { side: right, weight: balance },
        ].map(({ side, weight }) => {
          const highlighted = weight >= 50
          return (
            <div
              key={side.title}
              style={{
                borderColor: highlighted ? `${side.accent}55` : 'rgba(0,0,0,0.06)',
                opacity: 0.55 + (weight / 100) * 0.45,
              }}
              className="rounded-2xl border bg-white p-5 transition-all duration-200"
            >
              <span
                style={{ backgroundColor: `${side.accent}18`, color: side.accent }}
                className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
              >
                {side.badge}
              </span>
              <h4 className="font-apple-display mt-2 text-lg text-[#1D1D1F]">{side.title}</h4>
              <p className="mt-1 text-xs leading-relaxed font-semibold text-[#515154]">
                {side.summary}
              </p>

              <ul className="mt-3 space-y-1.5">
                {side.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs font-medium text-[#1D1D1F]">
                    <span
                      style={{ backgroundColor: side.accent }}
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {side.metrics && side.metrics.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-black/[0.06] pt-3">
                  {side.metrics.map((m) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold text-[#6E6E73]">
                        <span>{m.label}</span>
                        <span className="font-mono text-[#1D1D1F]">{m.value}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#EFEFF4]">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${m.value}%`, backgroundColor: side.accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
