import { motion } from 'framer-motion'
import { CheckCircle2, Link2, RotateCcw, Shuffle, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { QuizResult, VisualConnectQuizCard } from '../../types/yuno'

interface Props {
  card: VisualConnectQuizCard
  onComplete: (result: QuizResult) => void
}

type ConnectVariant = 'classic-curves' | 'mirrored-curves' | 'card-dock'

const VARIANTS: ConnectVariant[] = ['classic-curves', 'mirrored-curves', 'card-dock']
const VARIANT_LABELS: Record<ConnectVariant, string> = {
  'classic-curves': 'Kurven · Begriff → Einordnung',
  'mirrored-curves': 'Gespiegelt · Einordnung → Begriff',
  'card-dock': 'Karten-Andocken · Board',
}

const PAIR_COLORS = ['#0071E3', '#0F766E', '#D97706', '#7C3AED', '#BE185D']

/** Module-level tracker so consecutive connect tasks never repeat the same visual pattern */
let lastPickedVariant: ConnectVariant | null = null

function secureRandomFloat(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0] / 4294967296
  }
  return Math.random()
}

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(secureRandomFloat() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

function pickFreshVariant(exclude?: ConnectVariant | null): ConnectVariant {
  const pool = VARIANTS.filter((v) => v !== exclude)
  const chosen = pool[Math.floor(secureRandomFloat() * pool.length)] ?? VARIANTS[0]
  lastPickedVariant = chosen
  return chosen
}

function permutationKey(
  a: VisualConnectQuizCard['pairs'],
  b: VisualConnectQuizCard['pairs'],
): string {
  return `${a.map((x) => x.id).join(',')}|${b.map((x) => x.id).join(',')}`
}

/**
 * Generates a freshly randomized layout (both columns shuffled independently,
 * guaranteed derangement so no row sits straight across its match, and never
 * identical to the previous permutation).
 */
function buildFreshBoard(
  pairs: VisualConnectQuizCard['pairs'],
  prevPermKey?: string,
  prevVariant?: ConnectVariant | null,
) {
  const variant = pickFreshVariant(prevVariant ?? lastPickedVariant)

  if (pairs.length <= 1) {
    return {
      variant,
      sourceItems: [...pairs],
      targetItems: [...pairs],
      permKey: permutationKey(pairs, pairs),
    }
  }

  let sourceItems = fisherYatesShuffle(pairs)
  let targetItems = fisherYatesShuffle(pairs)

  for (let attempt = 0; attempt < 24; attempt++) {
    sourceItems = fisherYatesShuffle(pairs)
    targetItems = fisherYatesShuffle(pairs)
    const hasDirectMatch = targetItems.some((item, idx) => item.id === sourceItems[idx].id)
    const key = permutationKey(sourceItems, targetItems)
    if (!hasDirectMatch && key !== prevPermKey) {
      return { variant, sourceItems, targetItems, permKey: key }
    }
  }

  // Fallback rotation to guarantee no trivial 1:1 alignment
  if (targetItems.some((item, idx) => item.id === sourceItems[idx].id)) {
    targetItems = [...sourceItems.slice(1), sourceItems[0]]
  }

  return {
    variant,
    sourceItems,
    targetItems,
    permKey: permutationKey(sourceItems, targetItems),
  }
}

export function VisualConnectQuiz({ card, onComplete }: Props) {
  const [board, setBoard] = useState(() => buildFreshBoard(card.pairs))
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null)
  const [connections, setConnections] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  // Re-randomize completely whenever a different card is loaded
  useEffect(() => {
    setBoard((prev) => buildFreshBoard(card.pairs, prev.permKey, prev.variant))
    setActiveSourceId(null)
    setConnections({})
    setSubmitted(false)
  }, [card.id, card.pairs])

  const { variant, sourceItems, targetItems } = board
  const isMirrored = variant === 'mirrored-curves'

  const sourceColumnTitle = isMirrored ? card.rightColumnTitle : card.leftColumnTitle
  const targetColumnTitle = isMirrored ? card.leftColumnTitle : card.rightColumnTitle

  const getSourceText = (pair: VisualConnectQuizCard['pairs'][number]) =>
    isMirrored
      ? { main: pair.right, sub: pair.rightSub }
      : { main: pair.left, sub: pair.leftSub }

  const getTargetText = (pair: VisualConnectQuizCard['pairs'][number]) =>
    isMirrored
      ? { main: pair.left, sub: pair.leftSub }
      : { main: pair.right, sub: pair.rightSub }

  const handleReshuffle = () => {
    if (submitted) return
    setBoard((prev) => buildFreshBoard(card.pairs, prev.permKey, prev.variant))
    setActiveSourceId(null)
    setConnections({})
  }

  const handleSourceClick = (sourceId: string) => {
    if (submitted) return
    setActiveSourceId((cur) => (cur === sourceId ? null : sourceId))
  }

  const handleTargetClick = (targetId: string) => {
    if (submitted || !activeSourceId) return
    setConnections((prev) => {
      const next = { ...prev }
      for (const [k, v] of Object.entries(next)) {
        if (v === targetId) delete next[k]
      }
      next[activeSourceId] = targetId
      return next
    })
    setActiveSourceId(null)
  }

  const allLinked = Object.keys(connections).length === sourceItems.length

  const handleConfirm = () => {
    if (!allLinked || submitted) return
    const correctCount = sourceItems.filter((p) => connections[p.id] === p.id).length
    const allCorrect = correctCount === sourceItems.length
    setSubmitted(true)
    onComplete({
      correct: allCorrect,
      score: correctCount / sourceItems.length,
      summary: `${correctCount} von ${sourceItems.length} Paaren korrekt verbunden`,
    })
  }

  const allCorrect = submitted && sourceItems.every((p) => connections[p.id] === p.id)

  const getColorForSource = (sourceId: string) => {
    const idx = sourceItems.findIndex((p) => p.id === sourceId)
    return PAIR_COLORS[Math.max(0, idx) % PAIR_COLORS.length]
  }

  const getLinkedSourceForTarget = (targetId: string): string | undefined => {
    return Object.entries(connections).find(([, t]) => t === targetId)?.[0]
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#6E6E73]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0071E3]">
            <Link2 className="h-3.5 w-3.5" />
            {variant === 'card-dock'
              ? 'Wähle unten einen Begriff und docke ihn oben an die passende Karte an.'
              : isMirrored
                ? 'Gespiegelt: Klicke erst links eine Einordnung an, dann den passenden Begriff rechts.'
                : 'Klicke erst links ein Element an, dann das passende Gegenstück rechts.'}
          </span>
          <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#515154]">
            {VARIANT_LABELS[variant]}
          </span>
        </div>

        {!submitted && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReshuffle}
              className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F7] px-2.5 py-1 text-[11px] font-bold text-[#515154] transition hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
              title="Neu sortieren und Verbindungsmodus wechseln"
            >
              <Shuffle className="h-3 w-3" />
              Neu mischen
            </button>
            {Object.keys(connections).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setConnections({})
                  setActiveSourceId(null)
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <RotateCcw className="h-3 w-3" />
                Leeren
              </button>
            )}
          </div>
        )}
      </div>

      {variant === 'card-dock' ? (
        /* ==============================================================
           VARIANT 3: 2-TIER CARD-DOCK BOARD (Target Grid + Dockable Chips)
           ============================================================== */
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-[11px] font-bold tracking-wider text-[#86868B] uppercase">
              Ziel-Karten · {targetColumnTitle}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {targetItems.map((pair) => {
                const linkedSourceId = getLinkedSourceForTarget(pair.id)
                const linkedSource = linkedSourceId
                  ? sourceItems.find((s) => s.id === linkedSourceId)
                  : undefined
                const linkedIdx = linkedSourceId
                  ? sourceItems.findIndex((p) => p.id === linkedSourceId)
                  : -1
                const color = linkedSourceId ? getColorForSource(linkedSourceId) : undefined
                const isPairCorrect = submitted && linkedSourceId === pair.id
                const isPairWrong = submitted && linkedSourceId !== pair.id
                const targetText = getTargetText(pair)

                return (
                  <motion.button
                    key={pair.id}
                    type="button"
                    whileHover={!submitted && activeSourceId ? { scale: 1.02 } : undefined}
                    whileTap={!submitted && activeSourceId ? { scale: 0.98 } : undefined}
                    disabled={submitted || !activeSourceId}
                    onClick={() => handleTargetClick(pair.id)}
                    style={
                      !submitted && color
                        ? { borderColor: color, backgroundColor: `${color}10` }
                        : undefined
                    }
                    className={`flex flex-col justify-between gap-2.5 rounded-2xl border p-4 text-left transition ${
                      isPairCorrect
                        ? 'border-[#86EFAC] bg-[#F0FDF4]'
                        : isPairWrong
                          ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                          : activeSourceId
                            ? 'cursor-pointer border-dashed border-[#0071E3] bg-[#F0F7FF]'
                            : 'border-black/[0.08] bg-[#F5F5F7]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#1D1D1F]">{targetText.main}</p>
                      {targetText.sub && (
                        <p className="mt-0.5 text-xs text-[#6E6E73]">{targetText.sub}</p>
                      )}
                    </div>

                    <div className="min-h-[30px]">
                      {linkedSource ? (
                        <motion.div
                          initial={{ scale: 0.85, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                          style={{ backgroundColor: color ?? '#0071E3' }}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-white shadow-xs"
                        >
                          <span className="font-mono text-[10px] opacity-85">#{linkedIdx + 1}</span>
                          <span>{getSourceText(linkedSource).main}</span>
                        </motion.div>
                      ) : (
                        <span className="inline-flex rounded-full border border-dashed border-black/15 px-3 py-1 text-[11px] font-semibold text-[#86868B]">
                          {activeSourceId ? 'Hier andocken ↓' : 'Noch offen'}
                        </span>
                      )}
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-bold tracking-wider text-[#86868B] uppercase">
              Bausteine zum Andocken · {sourceColumnTitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {sourceItems.map((pair, idx) => {
                const isSelected = activeSourceId === pair.id
                const linkedTarget = connections[pair.id]
                const color = getColorForSource(pair.id)
                const isPairCorrect = submitted && linkedTarget === pair.id
                const isPairWrong = submitted && linkedTarget !== pair.id
                const sourceText = getSourceText(pair)

                return (
                  <motion.button
                    key={pair.id}
                    type="button"
                    whileHover={!submitted ? { y: -2 } : undefined}
                    whileTap={!submitted ? { scale: 0.96 } : undefined}
                    disabled={submitted}
                    onClick={() => handleSourceClick(pair.id)}
                    style={
                      !submitted && (isSelected || linkedTarget)
                        ? { borderColor: color, backgroundColor: `${color}16` }
                        : undefined
                    }
                    className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      isPairCorrect
                        ? 'border-[#86EFAC] bg-[#F0FDF4]'
                        : isPairWrong
                          ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                          : isSelected
                            ? 'ring-2 ring-[#0071E3]/30'
                            : 'border-black/[0.08] bg-white hover:border-black/20'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: linkedTarget || isSelected ? color : '#E5E5EA' }}
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                        linkedTarget || isSelected ? 'text-white' : 'text-[#515154]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-[#1D1D1F]">{sourceText.main}</p>
                      {sourceText.sub && (
                        <p className="text-[11px] text-[#6E6E73]">{sourceText.sub}</p>
                      )}
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ==============================================================
           VARIANT 1 & 2: ANIMATED BEZIER CURVES (Classic OR Mirrored)
           ============================================================== */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_76px_1fr] md:items-center">
          <div className="space-y-2.5">
            <p className="text-[11px] font-bold tracking-wider text-[#86868B] uppercase">
              {sourceColumnTitle}
            </p>
            {sourceItems.map((pair, idx) => {
              const isSelected = activeSourceId === pair.id
              const linkedTarget = connections[pair.id]
              const color = getColorForSource(pair.id)
              const isPairCorrect = submitted && linkedTarget === pair.id
              const isPairWrong = submitted && linkedTarget !== pair.id
              const sourceText = getSourceText(pair)

              return (
                <motion.button
                  key={pair.id}
                  type="button"
                  whileHover={!submitted ? { x: 2 } : undefined}
                  whileTap={!submitted ? { scale: 0.985 } : undefined}
                  disabled={submitted}
                  onClick={() => handleSourceClick(pair.id)}
                  style={
                    !submitted && (isSelected || linkedTarget)
                      ? { borderColor: color, backgroundColor: `${color}12` }
                      : undefined
                  }
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left transition ${
                    isPairCorrect
                      ? 'border-[#86EFAC] bg-[#F0FDF4]'
                      : isPairWrong
                        ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                        : 'border-black/[0.08] bg-[#F5F5F7] hover:border-black/20'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#1D1D1F]">{sourceText.main}</p>
                    {sourceText.sub && <p className="text-xs text-[#6E6E73]">{sourceText.sub}</p>}
                  </div>
                  <span
                    style={{
                      backgroundColor: linkedTarget || isSelected ? color : '#E5E5EA',
                    }}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                      linkedTarget || isSelected ? 'text-white' : 'text-[#515154]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </motion.button>
              )
            })}
          </div>

          <div className="hidden h-full md:block">
            <svg
              viewBox={`0 0 76 ${sourceItems.length * 76}`}
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {sourceItems.map((sourcePair, sourceIdx) => {
                const targetId = connections[sourcePair.id]
                if (!targetId) return null
                const targetIdx = targetItems.findIndex((r) => r.id === targetId)
                if (targetIdx === -1) return null
                const y1 = 44 + sourceIdx * 72
                const y2 = 44 + targetIdx * 72
                const strokeColor = submitted
                  ? targetId === sourcePair.id
                    ? '#16A34A'
                    : '#DC2626'
                  : getColorForSource(sourcePair.id)
                return (
                  <motion.path
                    key={`${sourcePair.id}-${targetId}`}
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    d={`M 0 ${y1} C 38 ${y1}, 38 ${y2}, 76 ${y2}`}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                )
              })}
            </svg>
          </div>

          <div className="space-y-2.5">
            <p className="text-[11px] font-bold tracking-wider text-[#86868B] uppercase">
              {targetColumnTitle}
            </p>
            {targetItems.map((pair) => {
              const linkedSourceId = getLinkedSourceForTarget(pair.id)
              const linkedIdx = linkedSourceId
                ? sourceItems.findIndex((p) => p.id === linkedSourceId)
                : -1
              const color = linkedSourceId ? getColorForSource(linkedSourceId) : undefined
              const isPairCorrect = submitted && linkedSourceId === pair.id
              const isPairWrong = submitted && linkedSourceId !== pair.id
              const targetText = getTargetText(pair)

              return (
                <motion.button
                  key={pair.id}
                  type="button"
                  whileHover={!submitted && activeSourceId ? { x: -2 } : undefined}
                  whileTap={!submitted && activeSourceId ? { scale: 0.985 } : undefined}
                  disabled={submitted || !activeSourceId}
                  onClick={() => handleTargetClick(pair.id)}
                  style={
                    !submitted && color
                      ? { borderColor: color, backgroundColor: `${color}12` }
                      : undefined
                  }
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                    isPairCorrect
                      ? 'border-[#86EFAC] bg-[#F0FDF4]'
                      : isPairWrong
                        ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                        : activeSourceId
                          ? 'cursor-pointer border-[#0071E3]/45 bg-[#F0F7FF] hover:border-[#0071E3]'
                          : 'border-black/[0.08] bg-[#F5F5F7]'
                  }`}
                >
                  <span
                    style={{ backgroundColor: color ?? '#E5E5EA' }}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                      color ? 'text-white' : 'text-[#6E6E73]'
                    }`}
                  >
                    {linkedIdx >= 0 ? linkedIdx + 1 : '·'}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#1D1D1F]">{targetText.main}</p>
                    {targetText.sub && <p className="text-xs text-[#6E6E73]">{targetText.sub}</p>}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      )}

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!allLinked}
            onClick={handleConfirm}
            className="rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0077ED] disabled:opacity-40"
          >
            Verbindungen prüfen ({Object.keys(connections).length}/{sourceItems.length})
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 text-sm ${
            allCorrect
              ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {allCorrect ? (
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            ) : (
              <XCircle className="h-4 w-4 text-[#DC2626]" />
            )}
            <span>
              {allCorrect
                ? 'Alle Zusammenhänge brillant verknüpft!'
                : 'Einige Verknüpfungen waren vertauscht — prüfe die markierten Paare.'}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#3A3A3C]">{card.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}
