import { motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'
import { useState } from 'react'
import type { MultipleChoiceQuizCard, QuizResult } from '../../types/yuno'

interface Props {
  card: MultipleChoiceQuizCard
  onComplete: (result: QuizResult) => void
}

function shuffleOptions<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = copy[i]
    copy[i] = copy[j]
    copy[j] = tmp
  }
  return copy
}

export function MultipleChoiceQuiz({ card, onComplete }: Props) {
  const [options] = useState(() => shuffleOptions(card.options))
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleChoose = (optionId: string) => {
    if (submitted) return
    setSelectedId(optionId)
    setSubmitted(true)
    const isCorrect = optionId === card.correctOptionId
    const chosen = options.find((o) => o.id === optionId)
    onComplete({
      correct: isCorrect,
      score: isCorrect ? 1 : 0,
      summary: isCorrect
        ? `Richtig: ${chosen?.label ?? ''}`
        : `Falsch gewählt (${chosen?.label ?? ''})`,
    })
  }

  const isCorrect = submitted && selectedId === card.correctOptionId

  return (
    <div className="space-y-4">
      {(card.contextLabel || card.contextQuote) && (
        <div className="rounded-2xl border border-black/[0.07] bg-[#F5F5F7] p-4">
          {card.contextLabel && (
            <div className="text-[11px] font-extrabold tracking-wide text-[#0071E3] uppercase">
              {card.contextLabel}
            </div>
          )}
          {card.contextQuote && (
            <p className="mt-1 text-sm leading-relaxed font-semibold text-[#1D1D1F] italic">
              „{card.contextQuote}“
            </p>
          )}
        </div>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((opt, idx) => {
          const isChosen = selectedId === opt.id
          const isRightOption = opt.id === card.correctOptionId
          const letter = String.fromCharCode(65 + idx)

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileHover={!submitted ? { y: -2 } : undefined}
              whileTap={!submitted ? { scale: 0.985 } : undefined}
              disabled={submitted}
              onClick={() => handleChoose(opt.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                submitted
                  ? isRightOption
                    ? 'border-[#86EFAC] bg-[#F0FDF4]'
                    : isChosen
                      ? 'border-[#FCA5A5] bg-[#FEF2F2]'
                      : 'border-black/[0.06] bg-[#FAFAFC] opacity-55'
                  : 'border-black/[0.08] bg-[#F5F5F7] hover:border-[#0071E3] hover:bg-[#F0F7FF]'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold ${
                  submitted && isRightOption
                    ? 'bg-[#16A34A] text-white'
                    : submitted && isChosen
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-white text-[#515154] ring-1 ring-black/[0.08]'
                }`}
              >
                {letter}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1D1D1F]">{opt.label}</p>
                {opt.sublabel && <p className="mt-0.5 text-xs text-[#6E6E73]">{opt.sublabel}</p>}
              </div>
            </motion.button>
          )
        })}
      </div>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 text-sm ${
            isCorrect
              ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? (
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            ) : (
              <XCircle className="h-4 w-4 text-[#DC2626]" />
            )}
            <span>{isCorrect ? 'Volltreffer!' : 'Nicht ganz — schau dir die Auflösung an:'}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#3A3A3C]">{card.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}
