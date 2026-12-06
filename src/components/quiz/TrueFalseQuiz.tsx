import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck, ShieldX, XCircle } from 'lucide-react'
import { useState } from 'react'
import type { QuizResult, TrueFalseQuizCard } from '../../types/yuno'

interface Props {
  card: TrueFalseQuizCard
  onComplete: (result: QuizResult) => void
}

export function TrueFalseQuiz({ card, onComplete }: Props) {
  const [choice, setChoice] = useState<boolean | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleJudge = (userAnswer: boolean) => {
    if (submitted) return
    setChoice(userAnswer)
    setSubmitted(true)
    const ok = userAnswer === card.isTrue
    onComplete({
      correct: ok,
      score: ok ? 1 : 0,
      summary: ok
        ? `Richtig erkannt (${card.isTrue ? 'Fakt' : 'Mythos'})`
        : `Falsch — die Aussage ist ${card.isTrue ? 'wahr (Fakt)' : 'falsch (Mythos)'}`,
    })
  }

  const isCorrect = submitted && choice === card.isTrue

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-black/[0.08] bg-[#F5F5F7] p-6">
        {card.contextBadge && (
          <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[#0071E3] uppercase ring-1 ring-black/[0.06]">
            {card.contextBadge}
          </span>
        )}
        <p className="mt-2 text-lg leading-relaxed font-extrabold text-[#1D1D1F]">
          „{card.statement}“
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <motion.button
          type="button"
          whileHover={!submitted ? { y: -2 } : undefined}
          whileTap={!submitted ? { scale: 0.98 } : undefined}
          disabled={submitted}
          onClick={() => handleJudge(true)}
          className={`flex items-center justify-center gap-2.5 rounded-2xl border px-5 py-4 text-sm font-extrabold transition ${
            submitted
              ? card.isTrue
                ? 'border-[#86EFAC] bg-[#F0FDF4] text-[#15803D]'
                : choice === true
                  ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
                  : 'border-black/[0.06] bg-[#FAFAFC] text-[#86868B] opacity-55'
              : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:border-[#16A34A] hover:bg-[#F0FDF4] hover:text-[#15803D]'
          }`}
        >
          <ShieldCheck className="h-5 w-5" />
          <span>Stimmt (Fakt)</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={!submitted ? { y: -2 } : undefined}
          whileTap={!submitted ? { scale: 0.98 } : undefined}
          disabled={submitted}
          onClick={() => handleJudge(false)}
          className={`flex items-center justify-center gap-2.5 rounded-2xl border px-5 py-4 text-sm font-extrabold transition ${
            submitted
              ? !card.isTrue
                ? 'border-[#86EFAC] bg-[#F0FDF4] text-[#15803D]'
                : choice === false
                  ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#DC2626]'
                  : 'border-black/[0.06] bg-[#FAFAFC] text-[#86868B] opacity-55'
              : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626]'
          }`}
        >
          <ShieldX className="h-5 w-5" />
          <span>Falsch (Mythos)</span>
        </motion.button>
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
            <span>
              {isCorrect
                ? 'Stark geurteilt!'
                : `Auflösung: Diese Aussage ist ${card.isTrue ? 'WAHR' : 'FALSCH'}.`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#3A3A3C]">{card.explanation}</p>
        </motion.div>
      )}
    </div>
  )
}
