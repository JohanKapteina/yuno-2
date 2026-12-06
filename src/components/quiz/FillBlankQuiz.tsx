import { motion } from 'framer-motion'
import { CheckCircle2, HelpCircle, Send, XCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { FillBlankQuizCard, QuizResult } from '../../types/yuno'

interface Props {
  card: FillBlankQuizCard
  onComplete: (result: QuizResult) => void
}

function normalizeAnswer(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[„“"'.:,;!?()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0))
  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    }
  }
  return dp[m][n]
}

function matchesAccepted(input: string, accepted: string[]): boolean {
  const normInput = normalizeAnswer(input)
  if (!normInput) return false
  return accepted.some((acc) => {
    const normAcc = normalizeAnswer(acc)
    if (normInput === normAcc) return true
    // Allow 1 small typo for words of length >= 5
    if (normAcc.length >= 5 && levenshtein(normInput, normAcc) <= 1) return true
    return false
  })
}

function shuffleWords(words: string[]): string[] {
  const arr = [...words]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

export function FillBlankQuiz({ card, onComplete }: Props) {
  const [value, setValue] = useState('')
  const [showWordBank, setShowWordBank] = useState(false)
  const [shuffledBank] = useState(() => (card.wordBank ? shuffleWords(card.wordBank) : []))
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault()
    if (submitted || !value.trim()) return
    const ok = matchesAccepted(value, [card.canonicalAnswer, ...card.acceptedAnswers])
    setCorrect(ok)
    setSubmitted(true)
    onComplete({
      correct: ok,
      score: ok ? 1 : 0,
      summary: ok
        ? `Richtig ausgefüllt: „${card.canonicalAnswer}“`
        : `Gesucht war: „${card.canonicalAnswer}“`,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-3xl border border-black/[0.08] bg-[#F5F5F7] p-5 text-base leading-relaxed font-bold text-[#1D1D1F] sm:text-lg">
        <span>{card.sentenceBefore}</span>{' '}
        <span
          className={`mx-1 inline-block rounded-xl border-2 px-3 py-0.5 font-mono text-sm font-extrabold sm:text-base ${
            submitted
              ? correct
                ? 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]'
                : 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B]'
              : 'border-dashed border-[#0071E3] bg-white text-[#0071E3]'
          }`}
        >
          {submitted ? card.canonicalAnswer : value.trim() || '_______'}
        </span>{' '}
        <span>{card.sentenceAfter}</span>
      </div>

      {!submitted && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={card.placeholder ?? 'Begriff oder Zahl eintippen…'}
              autoComplete="off"
              className="flex-1 rounded-full border border-black/[0.12] bg-white px-5 py-3 text-sm font-bold text-[#1D1D1F] placeholder-[#86868B] focus:border-[#0071E3] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!value.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0077ED] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Prüfen
            </button>
          </div>

          {shuffledBank.length > 0 && (
            <div className="space-y-2">
              {!showWordBank ? (
                <button
                  type="button"
                  onClick={() => setShowWordBank(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0071E3] hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Wortbank als Hilfe einblenden
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAFAFC] p-3 ring-1 ring-black/[0.06]">
                  <span className="text-[11px] font-extrabold text-[#86868B] uppercase">
                    Wortbank:
                  </span>
                  {shuffledBank.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => setValue(word)}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        value === word
                          ? 'bg-[#0071E3] text-white'
                          : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#E8F2FC]'
                      }`}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 text-sm ${
            correct
              ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
              : 'border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {correct ? (
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            ) : (
              <XCircle className="h-4 w-4 text-[#DC2626]" />
            )}
            <span>
              {correct
                ? `Perfekt erinnert: „${card.canonicalAnswer}“`
                : `Deine Eingabe „${value.trim()}“ passte nicht — gesucht war „${card.canonicalAnswer}“.`}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#3A3A3C]">{card.explanation}</p>
        </motion.div>
      )}
    </form>
  )
}
