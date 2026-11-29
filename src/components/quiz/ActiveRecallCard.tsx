import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Eye, Lightbulb, RotateCcw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { ActiveRecallQuizCard, QuizResult } from '../../types/yuno'

interface ActiveRecallCardProps {
  card: ActiveRecallQuizCard
  onComplete: (result: QuizResult) => void
}

export function ActiveRecallCard({ card, onComplete }: ActiveRecallCardProps) {
  const [revealed, setRevealed] = useState(false)
  const [checkedPoints, setCheckedPoints] = useState<Record<number, boolean>>({})
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState<'mastered' | 'retry' | null>(null)

  const togglePoint = (idx: number) => {
    if (submitted) return
    setCheckedPoints((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  const checkedCount = Object.values(checkedPoints).filter(Boolean).length
  const totalPoints = card.keyPoints.length

  const handleAssess = (correct: boolean) => {
    if (submitted) return
    setSubmitted(correct ? 'mastered' : 'retry')
    const ratio = totalPoints > 0 ? Math.max(correct ? 0.75 : 0.25, checkedCount / totalPoints) : correct ? 1 : 0.25
    onComplete({
      correct,
      score: correct ? Math.max(0.8, ratio) : Math.min(0.4, ratio),
      summary: correct ? 'Sicher abgerufen' : 'Zur erneuten Festigung markiert',
    })
  }

  return (
    <div className="space-y-4">
      {card.scenario && (
        <div className="rounded-2xl border border-[#0071E3]/15 bg-[#F2F8FF] p-4">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#0071E3] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Praxis-Szenario</span>
          </div>
          <p className="text-sm leading-relaxed font-medium text-[#1D1D1F]">{card.scenario}</p>
        </div>
      )}

      {!revealed ? (
        <div className="space-y-4 rounded-2xl border border-black/[0.07] bg-[#F5F5F7] p-5">
          <div>
            <label
              htmlFor={`recall-note-${card.id}`}
              className="mb-1.5 block text-xs font-bold text-[#515154]"
            >
              Kurzer Gedanken-Check (optional – erst im Kopf abrufen, dann aufdecken):
            </label>
            <textarea
              id={`recall-note-${card.id}`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Welche Schritte, Prinzipien oder Antworten fallen dir spontan ein?"
              className="w-full resize-none rounded-xl border border-black/[0.08] bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#AEAEB2] focus:border-[#0071E3] focus:outline-none"
            />
          </div>

          {card.hint && (
            <p className="text-xs font-medium text-[#6E6E73]">
              <strong className="text-[#1D1D1F]">Denkanstoß:</strong> {card.hint}
            </p>
          )}

          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#0071E3]"
          >
            <Eye className="h-4 w-4" />
            <span>Musterlösung aufdecken</span>
          </button>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-xs"
          >
            <div>
              <span className="inline-block rounded-full bg-[#E8F2FC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0071E3]">
                Kernantwort
              </span>
              <p className="mt-2 text-base leading-relaxed font-bold text-[#1D1D1F]">
                {card.answerSummary}
              </p>
            </div>

            {card.keyPoints.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#6E6E73]">
                  Hake ab, woran du dich aktiv erinnert hast ({checkedCount}/{totalPoints}):
                </p>
                <div className="grid gap-2">
                  {card.keyPoints.map((point, idx) => {
                    const checked = Boolean(checkedPoints[idx])
                    return (
                      <button
                        key={point}
                        type="button"
                        onClick={() => togglePoint(idx)}
                        disabled={Boolean(submitted)}
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${
                          checked
                            ? 'border-[#16A34A]/40 bg-[#F0FDF4] text-[#14532D]'
                            : 'border-black/[0.07] bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#EFEFF4]'
                        }`}
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            checked ? 'text-[#16A34A]' : 'text-[#C7C7CC]'
                          }`}
                        />
                        <span className="font-medium">{point}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {card.applicationTip && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#78350F]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <div>
                  <strong className="font-bold">Praxis-Transfer: </strong>
                  {card.applicationTip}
                </div>
              </div>
            )}

            <p className="text-xs leading-relaxed text-[#515154]">{card.explanation}</p>

            {!submitted ? (
              <div className="flex flex-wrap items-center gap-2.5 border-t border-black/[0.06] pt-4">
                <button
                  type="button"
                  onClick={() => handleAssess(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-5 py-2.5 text-xs font-extrabold text-[#DC2626] transition hover:bg-[#FEE2E2]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Noch unsicher (wiederholen)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAssess(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#15803D]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Saß sicher!</span>
                </button>
              </div>
            ) : (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                  submitted === 'mastered'
                    ? 'bg-[#F0FDF4] text-[#15803D]'
                    : 'bg-[#FEF2F2] text-[#DC2626]'
                }`}
              >
                {submitted === 'mastered'
                  ? '✓ Als sicher abgerufen gewertet — wähle unten dein SM-2-Intervall.'
                  : '↺ Zur baldigen Wiederholung vorgemerkt — wähle unten dein SM-2-Intervall.'}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
