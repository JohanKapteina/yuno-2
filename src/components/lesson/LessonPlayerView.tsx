import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Layers,
  Shuffle,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getCategoryById, getCategoryIcon } from '../../config/categories'
import {
  LESSON_QUIZ_ROUND_SIZE,
  getLessonPoolStats,
  pickLessonQuizRound,
} from '../../lib/questionPool'
import { useYunoStore } from '../../store/useYunoStore'
import type { LessonDefinition, QuizCard, QuizResult } from '../../types/yuno'
import { QUIZ_TYPE_LABELS, QuizRenderer } from '../quiz/QuizRenderer'

interface LessonPlayerViewProps {
  lesson: LessonDefinition
  onBackToDashboard: () => void
  onOpenReviewFolder: () => void
}

type PlayerPhase = 'learn' | 'quiz' | 'summary'

export function LessonPlayerView({
  lesson,
  onBackToDashboard,
  onOpenReviewFolder,
}: LessonPlayerViewProps) {
  const { state, updateScreenProgress, completeLessonWithQuizzes } = useYunoStore()
  const [phase, setPhase] = useState<PlayerPhase>('learn')
  const [screenIndex, setScreenIndex] = useState(0)

  // Always draw a fresh 5-question round from the lesson's deep question pool
  const [roundNonce, setRoundNonce] = useState(1)
  const [lastRoundIds, setLastRoundIds] = useState<string[]>([])
  const [activeQuizzes, setActiveQuizzes] = useState<QuizCard[]>(() =>
    pickLessonQuizRound(lesson.quizzes, state.reviewCards, LESSON_QUIZ_ROUND_SIZE),
  )

  const [quizIndex, setQuizIndex] = useState(0)
  const [quizResults, setQuizResults] = useState<Record<string, QuizResult>>({})
  const [completionInfo, setCompletionInfo] = useState<{
    earnedXp: number
    newlyAddedCards: number
  } | null>(null)

  // Quick-Lookup Drawer inside Frageteil so you can briefly check the Vorbereitungsteil!
  const [lookupOpen, setLookupOpen] = useState(false)
  const [lookupScreenIdx, setLookupScreenIdx] = useState(0)

  const category = getCategoryById(lesson.categoryId)
  const CatIcon = getCategoryIcon(category.iconName)

  const poolStats = useMemo(
    () => getLessonPoolStats(lesson.quizzes, state.reviewCards),
    [lesson.quizzes, state.reviewCards],
  )

  useEffect(() => {
    if (phase === 'learn') {
      updateScreenProgress(lesson.id, screenIndex)
    }
  }, [lesson.id, phase, screenIndex, updateScreenProgress])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [phase, screenIndex, quizIndex])

  const startFreshQuizRound = () => {
    const exclude = activeQuizzes.map((q) => q.id)
    const nextRound = pickLessonQuizRound(
      lesson.quizzes,
      state.reviewCards,
      LESSON_QUIZ_ROUND_SIZE,
      exclude.length > 0 ? exclude : lastRoundIds,
    )
    setLastRoundIds(exclude)
    setActiveQuizzes(nextRound)
    setQuizResults({})
    setQuizIndex(0)
    setRoundNonce((n) => n + 1)
    setPhase('quiz')
  }

  const totalSteps = lesson.screens.length + activeQuizzes.length
  const currentStepNumber =
    phase === 'learn'
      ? screenIndex + 1
      : phase === 'quiz'
        ? lesson.screens.length + quizIndex + 1
        : totalSteps

  const currentScreen = lesson.screens[screenIndex]
  const CurrentScreenComponent = currentScreen?.component
  const currentQuiz = activeQuizzes[quizIndex]
  const currentQuizAnswered = currentQuiz ? Boolean(quizResults[currentQuiz.id]) : false
  const LookupScreenComponent = lesson.screens[lookupScreenIdx]?.component

  const handleNextLearn = () => {
    if (screenIndex < lesson.screens.length - 1) {
      setScreenIndex((i) => i + 1)
    } else if (activeQuizzes.length > 0) {
      setPhase('quiz')
      setQuizIndex(0)
    } else {
      const info = completeLessonWithQuizzes(lesson, {})
      setCompletionInfo(info)
      setPhase('summary')
    }
  }

  const handlePrevLearn = () => {
    if (screenIndex > 0) setScreenIndex((i) => i - 1)
  }

  const handleNextQuiz = () => {
    if (quizIndex < activeQuizzes.length - 1) {
      setQuizIndex((i) => i + 1)
    } else {
      const boolMap: Record<string, boolean> = {}
      for (const q of activeQuizzes) {
        boolMap[q.id] = Boolean(quizResults[q.id]?.correct)
      }
      const info = completeLessonWithQuizzes(lesson, boolMap)
      setCompletionInfo(info)
      setPhase('summary')
    }
  }

  const correctQuizCount = activeQuizzes.filter((q) => quizResults[q.id]?.correct).length

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Lesson Top Bar */}
      <div className="mb-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.06] transition hover:bg-[#EFEFF4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Zurück zum Atlas
          </button>

          <div className="flex items-center gap-2.5">
            <span
              style={{ backgroundColor: category.accentSoft, color: category.accent }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
            >
              <CatIcon className="h-3.5 w-3.5" />
              {category.name}
            </span>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#515154] ring-1 ring-black/[0.06]">
              Pool: {lesson.quizzes.length} Fragen
            </span>
          </div>
        </div>

        {/* 2-Section Lesson Architecture Switch: Teil 1 Vorbereitungsteil | Teil 2 Frageteil */}
        <div className="grid gap-2 rounded-3xl bg-white p-2 shadow-xs ring-1 ring-black/[0.06] sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setPhase('learn')}
            className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left transition ${
              phase === 'learn'
                ? 'bg-[#E8F2FC] text-[#0071E3] ring-1 ring-[#0071E3]/25'
                : 'text-[#515154] hover:bg-[#F5F5F7]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-xl text-xs font-black ${
                  phase === 'learn'
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F2F2F7] text-[#6E6E73]'
                }`}
              >
                1
              </span>
              <div>
                <div className="text-xs font-extrabold">Vorbereitungsteil</div>
                <div className="text-[11px] font-medium opacity-80">
                  Komplettes Wissen · {lesson.screens.length} Screens
                </div>
              </div>
            </div>
            <BookOpen className="h-4 w-4 shrink-0 opacity-80" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (phase === 'summary') {
                startFreshQuizRound()
              } else {
                setPhase('quiz')
              }
            }}
            className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left transition ${
              phase === 'quiz' || phase === 'summary'
                ? 'bg-[#FFF3E6] text-[#D95300] ring-1 ring-[#FF6B00]/25'
                : 'text-[#515154] hover:bg-[#F5F5F7]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-xl text-xs font-black ${
                  phase === 'quiz' || phase === 'summary'
                    ? 'bg-[#FF6B00] text-white'
                    : 'bg-[#F2F2F7] text-[#6E6E73]'
                }`}
              >
                2
              </span>
              <div>
                <div className="text-xs font-extrabold">
                  Frageteil ({activeQuizzes.length} wechselnde Fragen)
                </div>
                <div className="text-[11px] font-medium opacity-80">
                  Zieht immer neu aus {lesson.quizzes.length} Pool-Fragen
                </div>
              </div>
            </div>
            <Target className="h-4 w-4 shrink-0 opacity-80" />
          </button>
        </div>

        {/* Clean Apple Progress Bar */}
        <div className="flex items-center gap-1.5">
          {lesson.screens.map((s, idx) => {
            const active = phase === 'learn' && idx === screenIndex
            const passed = phase !== 'learn' || idx < screenIndex
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setPhase('learn')
                  setScreenIndex(idx)
                }}
                title={`Vorbereitung ${idx + 1}: ${s.title}`}
                className={`h-2 flex-1 rounded-full transition-all ${
                  active
                    ? 'bg-[#0071E3]'
                    : passed
                      ? 'bg-[#0071E3]/45 hover:bg-[#0071E3]/70'
                      : 'bg-[#E5E5EA] hover:bg-[#D1D1D6]'
                }`}
              />
            )
          })}
          <span className="mx-0.5 h-3 w-px bg-black/15" aria-hidden="true" />
          {activeQuizzes.map((q, idx) => {
            const active = phase === 'quiz' && idx === quizIndex
            const done = phase === 'summary' || Boolean(quizResults[q.id])
            return (
              <div
                key={`${roundNonce}-${q.id}`}
                className={`h-2 flex-1 rounded-full transition-all ${
                  active ? 'bg-[#FF6B00]' : done ? 'bg-[#16A34A]' : 'bg-[#E5E5EA]'
                }`}
              />
            )
          })}
        </div>
      </div>

      {/* Main Stage */}
      <AnimatePresence mode="wait">
        {phase === 'learn' && CurrentScreenComponent && (
          <motion.div
            key={`screen-${currentScreen.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              {currentScreen.badge && (
                <span className="inline-block font-mono text-xs font-bold tracking-wide text-[#0071E3] uppercase">
                  Vorbereitung · {currentScreen.badge}
                </span>
              )}
              <h1 className="font-apple-black text-3xl leading-[1.08] text-[#1D1D1F] sm:text-4xl">
                {currentScreen.title}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed font-medium text-[#515154] sm:text-base">
                {currentScreen.subtitle}
              </p>
            </div>

            <CurrentScreenComponent />

            <div className="flex items-center justify-between gap-3 border-t border-black/[0.08] pt-6">
              <button
                type="button"
                disabled={screenIndex === 0}
                onClick={handlePrevLearn}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.08] transition hover:bg-[#F2F2F7] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
                Zurück
              </button>

              <span className="hidden font-mono text-xs font-semibold text-[#86868B] sm:inline">
                Vorbereitung {currentStepNumber} / {lesson.screens.length}
              </span>

              <button
                type="button"
                onClick={handleNextLearn}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0077ED]"
              >
                <span>
                  {screenIndex === lesson.screens.length - 1
                    ? `Weiter zum Frageteil (${activeQuizzes.length} Fragen)`
                    : 'Weiter'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'quiz' && currentQuiz && (
          <motion.div
            key={`quiz-${roundNonce}-${currentQuiz.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="apple-card space-y-6 rounded-[32px] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#FF6B00] uppercase">
                <Target className="h-4 w-4" />
                <span>
                  Frageteil · Frage {quizIndex + 1} von {activeQuizzes.length}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLookupScreenIdx(0)
                    setLookupOpen(true)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FC] px-3 py-1 text-xs font-bold text-[#0071E3] transition hover:bg-[#D6E9FA]"
                  title="Kurz im Vorbereitungsteil nachschlagen, ohne deine Frage zu verlieren"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Wissen nachschlagen
                </button>
                <span className="rounded-full bg-[#F2F2F7] px-3 py-1 font-mono text-[11px] font-bold text-[#515154]">
                  {QUIZ_TYPE_LABELS[currentQuiz.type]}
                </span>
              </div>
            </div>

            <h2 className="font-apple-black text-2xl leading-tight text-[#1D1D1F] sm:text-3xl">
              {currentQuiz.prompt}
            </h2>

            <QuizRenderer
              key={`${roundNonce}-${currentQuiz.id}`}
              card={currentQuiz}
              onComplete={(result) => {
                setQuizResults((prev) => ({ ...prev, [currentQuiz.id]: result }))
              }}
            />

            {currentQuizAnswered && (
              <div className="flex justify-end border-t border-black/[0.06] pt-5">
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0071E3]"
                >
                  <span>
                    {quizIndex === activeQuizzes.length - 1
                      ? 'Lektion abschließen & Streak sichern'
                      : 'Nächste Frage'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}

        {phase === 'summary' && (
          <motion.div
            key="lesson-summary"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="apple-card space-y-6 rounded-[32px] p-7 sm:p-10"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#15803D]">
                  <Award className="h-3.5 w-3.5" />
                  Lektion abgeschlossen · Streak-Tag gesichert!
                </div>
                <h2 className="font-apple-black mt-3 text-3xl text-[#1D1D1F] sm:text-4xl">
                  {lesson.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
                  <span className="font-apple-black block text-2xl text-[#0071E3] tabular-nums">
                    +{completionInfo?.earnedXp ?? lesson.xpReward} XP
                  </span>
                  <span className="text-[11px] font-bold text-[#86868B]">Verdient</span>
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
                  <span className="font-apple-black block text-2xl text-[#15803D] tabular-nums">
                    {correctQuizCount}/{activeQuizzes.length}
                  </span>
                  <span className="text-[11px] font-bold text-[#86868B]">Runde</span>
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
                  <span className="font-apple-black block text-2xl text-[#7C3AED] tabular-nums">
                    {poolStats.discoveredCount}/{poolStats.totalPool}
                  </span>
                  <span className="text-[11px] font-bold text-[#86868B]">Pool entdeckt</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#E8F2FC] p-4 text-sm text-[#1D1D1F]">
              <div className="flex items-center gap-3">
                <Layers className="h-5 w-5 shrink-0 text-[#0071E3]" />
                <p className="text-xs leading-relaxed font-medium sm:text-sm">
                  <strong>Smarter Fragen-Pool ({poolStats.totalPool} Fragen):</strong> Beim nächsten
                  Durchlauf oder in deiner 5-Karten Daily Dose werden automatisch{' '}
                  <strong>andere Fakten &amp; Formate</strong> aus dieser Lektion abgefragt.
                </p>
              </div>
              {lesson.quizzes.length > activeQuizzes.length && (
                <button
                  type="button"
                  onClick={startFreshQuizRound}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0071E3] shadow-2xs ring-1 ring-black/[0.06] transition hover:bg-[#F0F7FF]"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  5 neue Fragen aus Pool
                </button>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#86868B] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
                Kern-Erkenntnisse
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {lesson.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#F5F5F7] p-4 text-xs leading-relaxed font-medium text-[#1D1D1F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-5">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="rounded-full bg-[#F2F2F7] px-5 py-2.5 text-sm font-bold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
              >
                Zurück zum Dashboard
              </button>
              <button
                type="button"
                onClick={onOpenReviewFolder}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0077ED]"
              >
                <Layers className="h-4 w-4" />
                <span>Daily Dose / Wiederholung</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================
          QUICK-LOOKUP DRAWER (Vorbereitungsteil während des Frageteils aufklappen!)
         ======================================================================== */}
      <AnimatePresence>
        {lookupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLookupOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-md sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="apple-card flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-[#FAFAFC] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F2FC] text-[#0071E3]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#1D1D1F]">
                      Vorbereitungsteil nachschlagen · {lesson.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#6E6E73]">
                      Dein Fortschritt im Frageteil bleibt gespeichert — schau kurz nach und kehr
                      direkt zurück!
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLookupOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0077ED]"
                >
                  <X className="h-3.5 w-3.5" />
                  Zurück zur Frage
                </button>
              </div>

              {/* Screen Switcher Tabs inside Lookup */}
              <div className="flex flex-wrap gap-1.5 border-b border-black/[0.06] bg-white px-6 py-3">
                {lesson.screens.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setLookupScreenIdx(idx)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      lookupScreenIdx === idx
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                    }`}
                  >
                    {idx + 1}. {sc.badge ?? sc.title}
                  </button>
                ))}
              </div>

              {/* Scrollable Screen Preview */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-[#F5F5F7] p-6">
                <div>
                  <h4 className="font-apple-display text-xl text-[#1D1D1F]">
                    {lesson.screens[lookupScreenIdx]?.title}
                  </h4>
                  <p className="text-xs font-medium text-[#515154]">
                    {lesson.screens[lookupScreenIdx]?.subtitle}
                  </p>
                </div>
                {LookupScreenComponent && <LookupScreenComponent />}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
