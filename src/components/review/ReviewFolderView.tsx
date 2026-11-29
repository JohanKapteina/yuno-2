import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  BookMarked,
  CalendarClock,
  CheckCircle2,
  Compass,
  Filter,
  Layers,
  Play,
  Sparkles,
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
  const { allReviewCards, enrollBookQuizzes, recordReviewAttempt } = useYunoStore()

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
  const [currentIdx, setCurrentIdx] = useState(0)
  const [lastResult, setLastResult] = useState<QuizResult | null>(null)
  const [reviewedInSession, setReviewedInSession] = useState(0)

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

  const filteredDueCards = useMemo(
    () => filteredCards.filter((c) => isCardDue(c)),
    [filteredCards],
  )

  const startSession = (cardIds: string[]) => {
    if (cardIds.length === 0) return
    setSessionQueue(cardIds)
    setCurrentIdx(0)
    setLastResult(null)
    setReviewedInSession(0)
  }

  const activeCardId = sessionQueue ? sessionQueue[currentIdx] : null
  const activeEntry = activeCardId ? resolveQuizCardById(activeCardId) : undefined

  const handleRate = (quality: ReviewQuality) => {
    if (!activeCardId || !sessionQueue) return
    recordReviewAttempt(activeCardId, quality)
    setReviewedInSession((c) => c + 1)
    setLastResult(null)
    if (currentIdx < sessionQueue.length - 1) {
      setCurrentIdx((i) => i + 1)
    } else {
      setSessionQueue(null)
    }
  }

  if (sessionQueue && activeEntry) {
    const cat = getCategoryById(activeEntry.card.categoryId)
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSessionQueue(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.06] hover:bg-[#F2F2F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Sitzung beenden
          </button>
          <span className="font-mono text-xs font-bold text-[#0071E3]">
            Karte {currentIdx + 1} von {sessionQueue.length}
          </span>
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
              <span className="rounded-full bg-[#F2F2F7] px-3 py-0.5 font-mono text-[11px] font-bold text-[#515154]">
                {QUIZ_TYPE_LABELS[activeEntry.card.type]}
              </span>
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
      </div>
    )
  }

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
            <span>Spaced Repetition · Lektionen &amp; Bücher vereint</span>
          </div>
          <h1 className="font-apple-black mt-1 text-3xl text-[#1D1D1F] sm:text-4xl">
            Dein Wiederholungsordner
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filteredDueCards.length > 0 && (
            <button
              type="button"
              onClick={() => startSession(filteredDueCards.map((c) => c.cardId))}
              className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0077ED]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{filteredDueCards.length} fällige Karten starten</span>
            </button>
          )}
          {filteredCards.length > 0 && filteredDueCards.length === 0 && (
            <button
              type="button"
              onClick={() => startSession(filteredCards.map((c) => c.cardId))}
              className="inline-flex items-center gap-2 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0071E3]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Freies Training ({filteredCards.length} Karten)</span>
            </button>
          )}
        </div>
      </div>

      {/* Unified Filter Bar */}
      <section className="space-y-3 rounded-3xl border border-black/[0.06] bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-extrabold text-[#6E6E73]">
            <Filter className="h-3.5 w-3.5" />
            Filter:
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

        {/* Individual Lesson Filter Pills */}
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

        {/* Individual Book + Chapter/System Filter Pills */}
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

      {reviewedInSession > 0 && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-sm font-medium text-[#14532D]">
          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          <span>
            Starke Sitzung! Du hast <strong>{reviewedInSession}</strong> Karten wiederholt und deine
            SM-2-Intervalle aktualisiert.
          </span>
        </div>
      )}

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

      {filteredCards.length === 0 ? (
        <div className="apple-card flex flex-col items-center justify-center rounded-3xl p-12 text-center">
          <Layers className="h-10 w-10 text-[#AEAEB2]" />
          <h2 className="font-apple-display mt-4 text-xl text-[#1D1D1F]">
            Keine Karten in dieser Auswahl
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-[#6E6E73]">
            Wähle oben einen anderen Filter, um deine Lektions- oder Buch-Wissenskarten anzuzeigen.
          </p>
        </div>
      ) : (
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
                      onClick={() => startSession([cardState.cardId])}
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
      )}
    </div>
  )
}
