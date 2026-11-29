import { RotateCcw } from 'lucide-react'
import { useState } from 'react'

export interface DecisionNode {
  id: string
  situation: string
  detail?: string
  outcomeTone?: 'strong' | 'risky' | 'neutral'
  choices?: Array<{
    label: string
    hint?: string
    nextNodeId: string
  }>
  takeaway?: string
}

export interface DecisionTreePlaybookProps {
  startNodeId: string
  nodes: Record<string, DecisionNode>
}

/**
 * Reusable interactive branching Decision Tree / Scenario Playbook.
 */
export function DecisionTreePlaybook({ startNodeId, nodes }: DecisionTreePlaybookProps) {
  const [history, setHistory] = useState<string[]>([startNodeId])
  const currentId = history[history.length - 1]
  const current = nodes[currentId] ?? nodes[startNodeId]

  if (!current) return null

  const isTerminal = !current.choices || current.choices.length === 0

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold text-[#6E6E73]">
          Entscheidungs-Schritt {history.length}
        </span>
        {history.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHistory((h) => h.slice(0, -1))}
              className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]"
            >
              ← Einen Schritt zurück
            </button>
            <button
              type="button"
              onClick={() => setHistory([startNodeId])}
              className="inline-flex items-center gap-1 rounded-full bg-[#1D1D1F] px-3 py-1 text-xs font-bold text-white hover:bg-[#0071E3]"
            >
              <RotateCcw className="h-3 w-3" />
              Neu starten
            </button>
          </div>
        )}
      </div>

      <div
        className={`rounded-2xl border p-5 ${
          current.outcomeTone === 'strong'
            ? 'border-[#BBF7D0] bg-[#F0FDF4]'
            : current.outcomeTone === 'risky'
              ? 'border-[#FECACA] bg-[#FEF2F2]'
              : 'border-black/[0.07] bg-white'
        }`}
      >
        <p className="text-base leading-relaxed font-extrabold text-[#1D1D1F]">
          {current.situation}
        </p>
        {current.detail && (
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
            {current.detail}
          </p>
        )}

        {!isTerminal && current.choices && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {current.choices.map((choice) => (
              <button
                key={choice.label}
                type="button"
                onClick={() => setHistory((h) => [...h, choice.nextNodeId])}
                className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7] p-3.5 text-left transition hover:border-[#0071E3] hover:bg-[#E8F2FC]"
              >
                <span className="block text-sm font-extrabold text-[#1D1D1F]">{choice.label}</span>
                {choice.hint && (
                  <span className="mt-0.5 block text-[11px] font-medium text-[#6E6E73]">
                    {choice.hint}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {isTerminal && current.takeaway && (
          <div className="mt-4 rounded-xl bg-white/85 p-3.5 text-xs leading-relaxed font-bold text-[#1D1D1F] ring-1 ring-black/[0.06]">
            Erkenntnis: {current.takeaway}
          </div>
        )}
      </div>
    </div>
  )
}
