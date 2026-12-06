import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Layers,
  Play,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { BOOKS, getBookById } from '../../books/registry'
import { getCategoryById } from '../../config/categories'
import { LESSONS } from '../../lessons/registry'
import { resolveQuizCardById } from '../../lib/quizLookup'
import { formatDueLabel, isCardDue } from '../../lib/sm2'
import type { ReviewQuality } from '../../lib/sm2'
import { useYunoStore } from '../../store/useYunoStore'
import type { QuizResult } from '../../types/yuno'
import type { ReviewFilterPreset } from '../layout/TopNav'
import { QUIZ_TYPE_LABELS, QuizRenderer } from '../quiz/QuizRenderer'

interface ReviewFolderViewProps {
  preset?: ReviewFilterPreset
  onBackToDashboard: () => void
  onOpenLesson: (lessonId: string) => void
  onOpenBook: (bookId: string) => void
}

const LEITNER_BOX_LABELS = [
  'Box 1 · Neu',
  'Box 2 · 1–2 Tage',
  'Box 3 · 4–7 Tage',
  'Box 4 · 2+ Wochen',
  'Box 5 · Langzeit',
]

export function ReviewFolderView({
  preset,
  onBackToDashboard,
  onOpenLesson,
  onOpenBook,
}: ReviewFolderViewProps) {
  const {
    allReviewCards,
    dailyDose,
    streakSettings,
    updateStreakSettings,
    enrollBookQuizzes,
    recordReviewAttempt,
    completeReviewSession,
  } = useYunoStore()

  const [scope, setScope] = useState<'all' | 'lessons' | 'books' | 'book'>(preset?.scope ?? 'all')
  const [selectedLessonId, setSelectedLessonId] = useState<string>(preset?.lessonId ?? 'all')
  const [selectedBookId, setSelectedBookId] = useState<string>(
    preset?.bookId ?? BOOKS[0]?.id ?? '',
  )
  const [selectedSubFilter, setSelectedSubFilter] = useState<{
    kind: 'all' | 'chapter' | 'system'
    id?: string
  }>(
    preset?.chapterId
      ? { kind: 'chapter', id: preset.chapterId }
      : preset?.systemId
        ? { kind: 'system', id: preset.systemId }
        : { kind: 'all' },
  )

  const [sessionQueue, setSessionQueue] = useState<string[] | null>(() => {
    if (!preset?.autoStart || !preset.bookId) return null
    const book = getBookById(preset.bookId)
    if (!book) return null
    const ids = book.quizzes
      .filter((q) => {
        if (preset.chapterId) return q.chapterId === preset.chapterId
        if (preset.systemId) return q.systemId === preset.systemId
        return true
      })
      .map((q) => q.id)
    return ids.length > 0 ? ids : null
  })
  const [sessionLabel, setSessionLabel] = useState<string | null>(null)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [lastResult, setLastResult] = useState<QuizResult | null>(null)
  const [reviewedInSession, setReviewedInSession] = useState(0)
  const [lookupOpen, setLookupOpen] = useState(false)
  const [lookupScreenIdx, setLookupScreenIdx] = useState(0)

  useEffect(() => {
    if (scope === 'book' && selectedBookId) {
      const book = getBookById(selectedBookId)
      if (book) enrollBookQuizzes(book)
    } else if (scope === 'books') {
      for (const b of BOOKS) enrollBookQuizzes(b)
    }
  }, [enrollBookQuizzes, scope, selectedBookId])

  const selectedBook = selectedBookId ? getBookById(selectedBookId) : undefined

  const counts = useMemo(() => {
    let lessonsCount = 0
    let booksCount = 0
    for (const c of allReviewCards) {
      const resolved = resolveQuizCardById(c.cardId)
      if (!resolved) continue
      if (resolved.sourceType === 'lesson') lessonsCount += 1
      else booksCount += 1
    }
    return {
      all: lessonsCount + booksCount,
      lessons: lessonsCount,
      books: booksCount,
    }
  }, [allReviewCards])

  const filteredCards = useMemo(() => {
    return allReviewCards.filter((card) => {
      const resolved = resolveQuizCardById(card.cardId)
      if (!resolved) return false
      if (scope === 'lessons') {
        if (resolved.sourceType !== 'lesson') return false
        if (selectedLessonId !== 'all') {
          return resolved.lesson.id === selectedLessonId
        }
        return true
      }
      if (scope === 'books') return resolved.sourceType === 'book'
      if (scope === 'book') {
        if (resolved.sourceType !== 'book' || resolved.book.id !== selectedBookId) return false
        if (selectedSubFilter.kind === 'chapter' && selectedSubFilter.id) {
          return resolved.card.chapterId === selectedSubFilter.id
        }
        if (selectedSubFilter.kind === 'system' && selectedSubFilter.id) {
          return resolved.card.systemId === selectedSubFilter.id
        }
        return true
      }
      return true
    })
  }, [allReviewCards, scope, selectedLessonId, selectedBookId, selectedSubFilter])

  const startSession = (cardIds: string[], label?: string) => {
    if (cardIds.length === 0) return
    setSessionQueue(cardIds)
    setSessionLabel(label ?? null)
    setCurrentIdx(0)
    setLastResult(null)
    setReviewedInSession(0)
  }

  const activeCardId = sessionQueue ? sessionQueue[currentIdx] : null
  const activeEntry = activeCardId ? resolveQuizCardById(activeCardId) : undefined

  const handleRate = (quality: ReviewQuality) => {
    if (!activeCardId || !sessionQueue) return
    recordReviewAttempt(activeCardId, quality)
    const finishedCount = reviewedInSession + 1
    setReviewedInSession(finishedCount)
    setLastResult(null)
    if (currentIdx < sessionQueue.length - 1) {
      setCurrentIdx((i) => i + 1)
    } else {
      completeReviewSession(sessionLabel ?? 'Wiederholungs-Sitzung', finishedCount)
      setSessionQueue(null)
      setSessionLabel(null)
    }
  }

  if (sessionQueue && activeEntry) {
    const cat = getCategoryById(activeEntry.card.categoryId)
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSessionQueue(null)
              setSessionLabel(null)
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.06] hover:bg-[#F2F2F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Sitzung beenden
          </button>
          <div className="flex items-center gap-2">
            {sessionLabel && (
              <span className="rounded-full bg-[#E8F2FC] px-3 py-1 text-xs font-extrabold text-[#0071E3]">
                {sessionLabel}
              </span>
            )}
            <span className="font-mono text-xs font-bold text-[#0071E3]">
              Karte {currentIdx + 1} von {sessionQueue.length}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeEntry.card.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="apple-card space-y-6 rounded-[32px] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                {activeEntry.sourceType === 'book' ? (
                  <span
                    style={{
                      backgroundColor: activeEntry.book.accentSoft,
                      color: activeEntry.book.accent,
                    }}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-extrabold"
                  >
                    <BookMarked className="h-3 w-3" />
                    Buch · {activeEntry.sourceTitle}
                  </span>
                ) : (
                  <span
                    style={{ backgroundColor: cat.accentSoft, color: cat.accent }}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold"
                  >
                    <Compass className="h-3 w-3" />
                    {cat.name}
                  </span>
                )}
                <span className="text-xs font-semibold text-[#6E6E73]">
                  {activeEntry.sourceType === 'book'
                    ? activeEntry.sourceSubtitle ?? activeEntry.book.author
                    : activeEntry.sourceTitle}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeEntry.sourceType === 'lesson' && (
                  <button
                    type="button"
                    onClick={() => {
                      setLookupScreenIdx(0)
                      setLookupOpen(true)
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FC] px-3 py-1 text-xs font-bold text-[#0071E3] transition hover:bg-[#D6E9FA]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Wissen nachschlagen
                  </button>
                )}
                <span className="rounded-full bg-[#F2F2F7] px-3 py-0.5 font-mono text-[11px] font-bold text-[#515154]">
                  {QUIZ_TYPE_LABELS[activeEntry.card.type]}
                </span>
              </div>
            </div>

            <h2 className="font-apple-black text-2xl text-[#1D1D1F] sm:text-3xl">
              {activeEntry.card.prompt}
            </h2>

            <QuizRenderer card={activeEntry.card} onComplete={(res) => setLastResult(res)} />

            {lastResult && (
              <div className="space-y-3 border-t border-black/[0.06] pt-5">
                <p className="text-xs font-bold text-[#515154]">
                  Wie sicher saß diese Aufgabe? Dein SM-2-Intervall passt sich automatisch an:
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      { q: 1 as ReviewQuality, label: 'Nochmal', sub: 'Box 1 · Sofort' },
                      { q: 3 as ReviewQuality, label: 'Schwer', sub: 'Kurzes Intervall' },
                      { q: 4 as ReviewQuality, label: 'Gut', sub: 'Standard SM-2' },
                      { q: 5 as ReviewQuality, label: 'Leicht', sub: 'Bonus-Sprung' },
                    ] as const
                  ).map((btn) => {
                    const recommended =
                      (lastResult.correct && btn.q === 4) || (!lastResult.correct && btn.q === 1)
                    return (
                      <button
                        key={btn.q}
                        type="button"
                        onClick={() => handleRate(btn.q)}
                        className={`rounded-2xl border p-3.5 text-left transition hover:scale-[1.01] ${
                          recommended
                            ? 'border-[#0071E3] bg-[#E8F2FC]'
                            : 'border-black/[0.08] bg-[#F5F5F7] hover:bg-[#EFEFF4]'
                        }`}
                      >
                        <span className="block text-sm font-extrabold text-[#1D1D1F]">
                          {btn.label}
                        </span>
                        <span className="block text-[11px] font-medium text-[#6E6E73]">
                          {btn.sub}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Quick-Lookup Drawer for Lesson Review Cards */}
        <AnimatePresence>
          {lookupOpen && activeEntry.sourceType === 'lesson' && (() => {
            const lessonScreens = activeEntry.lesson.screens
            const LookupComp = lessonScreens[lookupScreenIdx]?.component
            return (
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
                  onClick={(e) => e.stopPropagation()}
                  className="apple-card flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-[#FAFAFC] px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 text-[#0071E3]" />
                      <h3 className="text-sm font-extrabold text-[#1D1D1F]">
                        Vorbereitungsteil nachschlagen · {activeEntry.lesson.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLookupOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-bold text-white hover:bg-[#0077ED]"
                    >
                      <X className="h-3.5 w-3.5" />
                      Zurück zur Wiederholung
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-b border-black/[0.06] bg-white px-6 py-3">
                    {lessonScreens.map((sc, idx) => (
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

                  <div className="flex-1 space-y-4 overflow-y-auto bg-[#F5F5F7] p-6">
                    <div>
                      <h4 className="font-apple-display text-xl text-[#1D1D1F]">
                        {lessonScreens[lookupScreenIdx]?.title}
                      </h4>
                      <p className="text-xs font-medium text-[#515154]">
                        {lessonScreens[lookupScreenIdx]?.subtitle}
                      </p>
                    </div>
                    {LookupComp && <LookupComp />}
                  </div>
                </motion.div>
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>
    )
  }

  const dailyPct = Math.min(100, Math.round((dailyDose.reviewedToday / dailyDose.targetSize) * 100))

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#6E6E73] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Zurück zu den Lektionen
          </button>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#0071E3] uppercase">
            <Layers className="h-4 w-4" />
            <span>Smart Spaced Repetition · Minimaler Aufwand, maximales Behalten</span>
          </div>
          <h1 className="font-apple-black mt-1 text-3xl text-[#1D1D1F] sm:text-4xl">
            Dein Wiederholungsordner
          </h1>
        </div>

        {/* Daily Dose Size Selector */}
        <div className="flex items-center gap-1.5 rounded-full bg-white p-1 shadow-xs ring-1 ring-black/[0.06]">
          <span className="pl-2.5 text-[11px] font-bold text-[#6E6E73]">Daily Dose:</span>
          {[
            { size: 5, label: '5 · Kurz' },
            { size: 7, label: '7 · Optimal' },
            { size: 10, label: '10 · Intensiv' },
          ].map((opt) => {
            const active = (streakSettings.dailyDoseTarget ?? 5) === opt.size
            return (
              <button
                key={opt.size}
                type="button"
                onClick={() => updateStreakSettings({ dailyDoseTarget: opt.size })}
                className={`rounded-full px-3 py-1 text-xs font-extrabold transition ${
                  active ? 'bg-[#1D1D1F] text-white' : 'text-[#515154] hover:bg-[#F2F2F7]'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* ====================================================================
          DAILY DOSE HERO — ALWAYS ONE FOCUSED SOURCE, NEVER OVERWHELMING
         ==================================================================== */}
      <section className="apple-card relative overflow-hidden rounded-[32px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                  dailyDose.completedToday
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-[#E8F2FC] text-[#0071E3]'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                {dailyDose.completedToday
                  ? 'Daily Dose heute erledigt ✓'
                  : 'Empfohlene Daily Dose für heute'}
              </span>
              {dailyDose.recommended && (
                <span
                  style={{
                    backgroundColor: dailyDose.recommended.accentSoft,
                    color: dailyDose.recommended.accent,
                  }}
                  className="rounded-full px-3 py-1 text-xs font-extrabold"
                >
                  {dailyDose.recommended.sourceBadge}: {dailyDose.recommended.sourceTitle}
                </span>
              )}
            </div>

            <h2 className="font-apple-black text-2xl text-[#1D1D1F] sm:text-3xl">
              {dailyDose.completedToday
                ? 'Dein Gedächtnis ist für heute auf Optimal-Kurs!'
                : dailyDose.recommended
                  ? `${dailyDose.recommended.cardIds.length} fokussierte Karten zu „${dailyDose.recommended.sourceTitle}“`
                  : 'Alle Themen sitzen — heute keine Wiederholung nötig'}
            </h2>

            <p className="text-sm leading-relaxed font-medium text-[#515154]">
              {dailyDose.completedToday
                ? `Du hast heute bereits ${dailyDose.reviewedToday} von ${dailyDose.targetSize} Daily-Dose-Karten geschafft. Du kannst entspannt Schluss machen — oder freiwillig noch einen kurzen Themen-Block wählen.`
                : dailyDose.recommended
                  ? dailyDose.recommended.reason
                  : 'Alle SM-2-Intervalle liegen in der Zukunft.'}
            </p>

            {/* Daily Progress Bar */}
            <div className="max-w-md space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-[#515154]">Heutiges Ziel</span>
                <span className="font-mono text-[#1D1D1F]">
                  {dailyDose.reviewedToday} / {dailyDose.targetSize} Karten ({dailyPct}%)
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-[#EFEFF4]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${dailyPct}%`,
                    backgroundColor: dailyDose.completedToday ? '#16A34A' : '#0071E3',
                  }}
                />
              </div>
            </div>
          </div>

          {dailyDose.recommended && (
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <button
                type="button"
                onClick={() =>
                  startSession(
                    dailyDose.recommended!.cardIds,
                    `Daily Dose · ${dailyDose.recommended!.sourceTitle}`,
                  )
                }
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition ${
                  dailyDose.completedToday
                    ? 'bg-[#1D1D1F] hover:bg-[#0071E3]'
                    : 'bg-[#0071E3] hover:bg-[#0077ED]'
                }`}
              >
                <Play className="h-4 w-4 fill-current" />
                <span>
                  {dailyDose.completedToday
                    ? `Bonus-Block (${dailyDose.recommended.cardIds.length} Karten)`
                    : `Daily Dose starten (${dailyDose.recommended.cardIds.length} Karten)`}
                </span>
              </button>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E6E73]">
                <Clock className="h-3.5 w-3.5" />
                ca. {dailyDose.recommended.estimatedMinutes} Min. · 100 % ein Thema
              </span>
            </div>
          )}
        </div>

        {/* Alternative Single-Source Focused Blocks */}
        {dailyDose.alternatives.length > 0 && (
          <div className="mt-6 border-t border-black/[0.06] pt-4">
            <div className="mb-2.5 text-[11px] font-extrabold tracking-wide text-[#86868B] uppercase">
              Oder heute lieber ein anderer fokussierter Themen-Block (immer nur 1 Quelle):
            </div>
            <div className="flex flex-wrap gap-2">
              {dailyDose.alternatives.map((opt) => (
                <button
                  key={opt.sourceKey}
                  type="button"
                  onClick={() => startSession(opt.cardIds, `Fokus · ${opt.sourceTitle}`)}
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-[#FAFAFC] px-3.5 py-2 text-xs font-bold text-[#1D1D1F] transition hover:border-[#0071E3]/40 hover:bg-[#E8F2FC]"
                >
                  <span
                    style={{ backgroundColor: opt.accentSoft, color: opt.accent }}
                    className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                  >
                    {opt.sourceBadge}
                  </span>
                  <span>{opt.sourceTitle}</span>
                  <span className="font-mono text-[11px] text-[#6E6E73]">
                    ({opt.cardIds.length} · ~{opt.estimatedMinutes}m)
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {reviewedInSession > 0 && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-sm font-medium text-[#14532D]">
          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          <span>
            Starke Sitzung! Du hast <strong>{reviewedInSession}</strong> Karten fokussiert wiederholt
            und deine SM-2-Intervalle aktualisiert.
          </span>
        </div>
      )}

      {/* Unified Filter Bar for Targeted Drilling */}
      <section className="space-y-3 rounded-3xl border border-black/[0.06] bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-extrabold text-[#6E6E73]">
              <Filter className="h-3.5 w-3.5" />
              Gezielt filtern:
            </span>
            {(
              [
                { id: 'all', label: `Alles (${counts.all})` },
                { id: 'lessons', label: `Nur Lektionen (${counts.lessons})` },
                { id: 'books', label: `Nur Bücher (${counts.books})` },
                { id: 'book', label: 'Bestimmtes Buch' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setScope(tab.id)
                  if (tab.id !== 'book') setSelectedSubFilter({ kind: 'all' })
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  scope === tab.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredCards.length > 0 && (
            <button
              type="button"
              onClick={() =>
                startSession(
                  filteredCards.slice(0, dailyDose.targetSize).map((c) => c.cardId),
                  'Gezielte Auswahl',
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F2F7] px-3.5 py-1.5 text-xs font-extrabold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
              <span>Auswahl üben (max. {dailyDose.targetSize})</span>
            </button>
          )}
        </div>

        {scope === 'lessons' && LESSONS.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-black/[0.06] pt-3">
            <span className="pr-1 text-[11px] font-bold text-[#6E6E73]">Lektion:</span>
            <button
              type="button"
              onClick={() => setSelectedLessonId('all')}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                selectedLessonId === 'all'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              Alle Lektionen
            </button>
            {LESSONS.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  selectedLessonId === lesson.id
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {lesson.title} ({lesson.quizzes.length})
              </button>
            ))}
          </div>
        )}

        {scope === 'book' && BOOKS.length > 0 && (
          <div className="space-y-2.5 border-t border-black/[0.06] pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#6E6E73]">Buch:</span>
              {BOOKS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBookId(b.id)
                    setSelectedSubFilter({ kind: 'all' })
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    selectedBookId === b.id
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-[#F2F2F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {b.title} ({b.quizzes.length})
                </button>
              ))}
            </div>

            {selectedBook && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSubFilter({ kind: 'all' })}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    selectedSubFilter.kind === 'all'
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  Ganzes Buch
                </button>
                {selectedBook.systems.map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedSubFilter({ kind: 'system', id: sys.id })}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      selectedSubFilter.kind === 'system' && selectedSubFilter.id === sys.id
                        ? 'bg-[#DCFCE7] text-[#15803D]'
                        : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E5E5EA]'
                    }`}
                  >
                    System: {sys.title}
                  </button>
                ))}
                {selectedBook.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedSubFilter({ kind: 'chapter', id: ch.id })}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      selectedSubFilter.kind === 'chapter' && selectedSubFilter.id === ch.id
                        ? 'bg-[#E8F2FC] text-[#0071E3]'
                        : 'bg-[#F5F5F7] text-[#515154] hover:bg-[#E5E5EA]'
                    }`}
                  >
                    Kap. {ch.number}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {LEITNER_BOX_LABELS.map((label, idx) => {
          const boxNum = idx + 1
          const count = filteredCards.filter((c) => c.box === boxNum).length
          return (
            <div key={label} className="apple-card rounded-2xl p-4">
              <span className="font-apple-black text-3xl text-[#1D1D1F] tabular-nums">{count}</span>
              <p className="mt-1 text-xs font-semibold text-[#6E6E73]">{label}</p>
            </div>
          )
        })}
      </div>

      <div className="space-y-3">
        <h2 className="text-xs font-bold tracking-wide text-[#86868B] uppercase">
          Gefilterte Karten ({filteredCards.length})
        </h2>

        <div className="grid gap-3 md:grid-cols-2">
          {filteredCards.map((cardState) => {
            const entry = resolveQuizCardById(cardState.cardId)
            if (!entry) return null
            const cat = getCategoryById(cardState.categoryId)
            const due = isCardDue(cardState)

            return (
              <div
                key={cardState.cardId}
                className="apple-card flex flex-col justify-between gap-4 rounded-2xl p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {entry.sourceType === 'book' ? (
                        <span
                          style={{
                            backgroundColor: entry.book.accentSoft,
                            color: entry.book.accent,
                          }}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                        >
                          <BookMarked className="h-3 w-3" />
                          Buch
                        </span>
                      ) : (
                        <span
                          style={{ backgroundColor: cat.accentSoft, color: cat.accent }}
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        >
                          {cat.name}
                        </span>
                      )}
                      <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#515154]">
                        {QUIZ_TYPE_LABELS[entry.card.type]}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        due
                          ? 'bg-[#FEE2E2] text-[#DC2626]'
                          : 'bg-[#F2F2F7] text-[#6E6E73]'
                      }`}
                    >
                      <CalendarClock className="h-3 w-3" />
                      {formatDueLabel(cardState.dueDate)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-bold text-[#1D1D1F]">{entry.card.prompt}</p>
                  <button
                    type="button"
                    onClick={() =>
                      entry.sourceType === 'book'
                        ? onOpenBook(entry.book.id)
                        : onOpenLesson(entry.lesson.id)
                    }
                    className="mt-1 text-xs font-semibold text-[#0071E3] hover:underline"
                  >
                    Aus: {entry.sourceTitle}
                    {entry.sourceSubtitle ? ` · ${entry.sourceSubtitle}` : ''}
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-black/[0.06] pt-3 text-xs text-[#6E6E73]">
                  <span className="font-mono font-semibold">
                    Box {cardState.box}/5 · Ease {cardState.easeFactor.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => startSession([cardState.cardId], entry.sourceTitle)}
                    className="font-bold text-[#0071E3] hover:underline"
                  >
                    Einzeln üben →
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
