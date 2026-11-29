import { ArrowRight, GitBranch } from 'lucide-react'
import { useState } from 'react'

export interface CauseEffectStep {
  id: string
  badge: string
  title: string
  summary: string
  detail: string
  accent?: string
}

export interface CauseEffectFlowProps {
  primaryLabel?: string
  primarySteps: CauseEffectStep[]
  alternateLabel?: string
  alternateSteps?: CauseEffectStep[]
}

/**
 * Reusable interactive Cause -> Tipping Point -> Effect chain with optional
 * "Was wäre wenn?" alternate path toggle.
 */
export function CauseEffectFlow({
  primaryLabel = 'Realverlauf / Standard-Pfad',
  primarySteps,
  alternateLabel = 'Gegenpfad (Was wäre wenn?)',
  alternateSteps,
}: CauseEffectFlowProps) {
  const [branch, setBranch] = useState<'primary' | 'alternate'>('primary')
  const steps = branch === 'alternate' && alternateSteps ? alternateSteps : primarySteps
  const [activeIdx, setActiveIdx] = useState(0)
  const safeIdx = Math.min(activeIdx, Math.max(0, steps.length - 1))
  const current = steps[safeIdx]

  return (
    <div className="space-y-4">
      {alternateSteps && alternateSteps.length > 0 && (
        <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
          <button
            type="button"
            onClick={() => {
              setBranch('primary')
              setActiveIdx(0)
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
              branch === 'primary' ? 'bg-[#1D1D1F] text-white' : 'text-[#515154]'
            }`}
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              setBranch('alternate')
              setActiveIdx(0)
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
              branch === 'alternate' ? 'bg-[#0071E3] text-white' : 'text-[#515154]'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" />
            {alternateLabel}
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, idx) => {
          const selected = idx === safeIdx
          const color = step.accent ?? '#0071E3'
          return (
            <div key={step.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={selected ? { borderColor: color, backgroundColor: `${color}12` } : undefined}
                className={`rounded-2xl border px-3.5 py-2.5 text-left transition ${
                  selected
                    ? 'shadow-xs'
                    : 'border-black/[0.08] bg-white hover:border-black/20'
                }`}
              >
                <span
                  style={{ color }}
                  className="block font-mono text-[10px] font-extrabold uppercase"
                >
                  {step.badge}
                </span>
                <span className="mt-0.5 block text-xs font-extrabold text-[#1D1D1F]">
                  {step.title}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <ArrowRight className="h-4 w-4 shrink-0 text-[#AEAEB2]" />
              )}
            </div>
          )
        })}
      </div>

      {current && (
        <div className="rounded-2xl bg-white p-5 ring-1 ring-black/[0.06]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-extrabold text-[#0071E3]">
              Schritt {safeIdx + 1} von {steps.length} · {current.badge}
            </span>
            {steps.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveIdx((safeIdx + 1) % steps.length)}
                className="rounded-full bg-[#F2F2F7] px-3 py-1 text-[11px] font-bold text-[#1D1D1F] hover:bg-[#E5E5EA]"
              >
                Weiter →
              </button>
            )}
          </div>
          <h4 className="font-apple-display mt-1.5 text-lg text-[#1D1D1F]">{current.title}</h4>
          <p className="mt-1 text-sm font-bold text-[#1D1D1F]">{current.summary}</p>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
            {current.detail}
          </p>
        </div>
      )}
    </div>
  )
}
