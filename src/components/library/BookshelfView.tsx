import { motion } from 'framer-motion'
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { BOOKS } from '../../books/registry'
import { useYunoStore } from '../../store/useYunoStore'
import type { BookDefinition, BookReadingStatus } from '../../types/yuno'
import { StreakWeekStrip } from '../ui/StreakWeekStrip'

interface BookshelfViewProps {
  onOpenBook: (bookId: string) => void
  onQuizBook: (bookId: string) => void
}

function chunkBooks(list: BookDefinition[], size: number): BookDefinition[][] {
  const rows: BookDefinition[][] = []
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size))
  }
  return rows
}

export function BookshelfView({ onOpenBook, onQuizBook }: BookshelfViewProps) {
  const { state } = useYunoStore()
  const [statusFilter, setStatusFilter] = useState<'all' | BookReadingStatus>('all')
  const [topicFilter, setTopicFilter] = useState<string>('all')
  const [query, setQuery] = useState('')

  const allTopics = useMemo(() => {
    const set = new Set<string>()
    for (const book of BOOKS) {
      for (const topic of book.topics) set.add(topic)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'de'))
  }, [])

  const getEffectiveStatus = (book: BookDefinition): BookReadingStatus => {
    return state.bookProgress?.[book.id]?.status ?? book.status
  }

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BOOKS.filter((book) => {
      const effectiveStatus = state.bookProgress?.[book.id]?.status ?? book.status
      if (statusFilter !== 'all' && effectiveStatus !== statusFilter) return false
      if (topicFilter !== 'all' && !book.topics.includes(topicFilter)) return false
      if (!q) return true
      const haystack = [
        book.title,
        book.subtitle,
        book.author,
        book.coreThesis,
        ...book.topics,
        ...book.chapters.map((c) => `${c.title} ${c.oneLiner}`),
        ...book.systems.map((s) => `${s.title} ${s.tagline}`),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query, state.bookProgress, statusFilter, topicFilter])

  const shelfRows = useMemo(() => chunkBooks(filteredBooks, 4), [filteredBooks])

  const stats = useMemo(() => {
    const totalBooks = BOOKS.length
    const totalSystems = BOOKS.reduce((sum, b) => sum + b.systems.length, 0)
    const totalQuizzes = BOOKS.reduce((sum, b) => sum + b.quizzes.length, 0)
    const readingCount = BOOKS.filter((b) => (state.bookProgress?.[b.id]?.status ?? b.status) === 'reading').length
    return { totalBooks, totalSystems, totalQuizzes, readingCount }
  }, [state.bookProgress])

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header / Editorial Hero + Unified Streak Strip */}
      <section className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div className="apple-card relative flex flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-9">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-50 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(21,128,61,0.20), transparent 70%)' }}
          />
          <div className="relative space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#15803D]">
              <BookMarked className="h-3.5 w-3.5" />
              <span>Persönliche Bibliothek · Systeme statt bloßer Zitate</span>
            </div>
            <h1 className="font-apple-black text-3xl text-[#1D1D1F] sm:text-4xl">
              Deine interaktive Bücherwand
            </h1>
            <p className="text-sm leading-relaxed text-[#515154] sm:text-base">
              Jedes Buch lässt sich nahtlos zwischen <strong>Kapitel-Reihenfolge</strong> und{' '}
              <strong>übergreifenden Sinn- &amp; System-Clustern</strong> umschalten — vom schnellen
              10-Sekunden-Überblick bis zum interaktiven Deep-Dive.
            </p>
          </div>

          <div className="relative mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
              <div className="font-apple-black text-2xl text-[#1D1D1F] tabular-nums">
                {stats.totalBooks}
              </div>
              <div className="text-[11px] font-bold text-[#6E6E73]">
                {stats.totalBooks === 1 ? 'Buch' : 'Bücher'}
              </div>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
              <div className="font-apple-black text-2xl text-[#0071E3] tabular-nums">
                {stats.totalSystems}
              </div>
              <div className="text-[11px] font-bold text-[#6E6E73]">Systeme</div>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-center">
              <div className="font-apple-black text-2xl text-[#15803D] tabular-nums">
                {stats.totalQuizzes}
              </div>
              <div className="text-[11px] font-bold text-[#6E6E73]">Quizfragen</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <StreakWeekStrip />
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="flex flex-col gap-3 rounded-3xl border border-black/[0.06] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'Alle Bücher' },
              { id: 'reading', label: 'Lese ich gerade' },
              { id: 'completed', label: 'Abgeschlossen' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                statusFilter === tab.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              {tab.label}
            </button>
          ))}

          {allTopics.length > 0 && (
            <div className="ml-1 flex flex-wrap items-center gap-1 border-l border-black/[0.08] pl-2.5">
              <button
                type="button"
                onClick={() => setTopicFilter('all')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                  topicFilter === 'all'
                    ? 'bg-[#E8F2FC] text-[#0071E3]'
                    : 'text-[#6E6E73] hover:bg-[#F2F2F7]'
                }`}
              >
                Alle Themen
              </button>
              {allTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicFilter(topic)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    topicFilter === topic
                      ? 'bg-[#E8F2FC] text-[#0071E3]'
                      : 'text-[#6E6E73] hover:bg-[#F2F2F7]'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buch, Autor oder System suchen…"
            className="w-full rounded-full border border-black/[0.08] bg-[#F5F5F7] py-2 pr-4 pl-10 text-xs font-medium text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Bookshelf Rows */}
      {filteredBooks.length === 0 ? (
        <div className="apple-card flex flex-col items-center justify-center rounded-[28px] p-12 text-center">
          <BookOpen className="h-10 w-10 text-[#AEAEB2]" />
          <h2 className="font-apple-display mt-4 text-xl text-[#1D1D1F]">
            Keine Bücher für diesen Filter gefunden
          </h2>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Setze den Filter oder Suchbegriff zurück, um deine gesamte Bücherwand anzuzeigen.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all')
              setTopicFilter('all')
              setQuery('')
            }}
            className="mt-4 rounded-full bg-[#0071E3] px-5 py-2 text-xs font-bold text-white hover:bg-[#0077ED]"
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {shelfRows.map((row, rowIdx) => (
            <div key={rowIdx} className="relative">
              {/* Illuminated Shelf Gallery Container */}
              <div className="rounded-[32px] border border-black/[0.06] bg-gradient-to-b from-white via-[#FAFAFC] to-[#F2F2F5] px-5 pt-7 pb-0 shadow-xs sm:px-8">
                {/* Subtle overhead gallery light accent */}
                <div
                  className="pointer-events-none mx-auto mb-6 h-1 w-2/3 rounded-full opacity-60"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent, rgba(245,158,11,0.35), rgba(0,113,227,0.28), transparent)',
                  }}
                />

                <div className="grid grid-cols-1 gap-7 pb-7 sm:grid-cols-2 lg:grid-cols-4">
                  {row.map((book) => {
                    const effectiveStatus = getEffectiveStatus(book)
                    const progress = state.bookProgress?.[book.id]
                    const totalNodes = book.chapters.length + book.systems.length
                    const masteredCount = progress?.masteredNodeIds.length ?? 0
                    const masteryPct =
                      totalNodes > 0 ? Math.min(100, Math.round((masteredCount / totalNodes) * 100)) : 0

                    return (
                      <motion.article
                        key={book.id}
                        whileHover={{ y: -5 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        className="group flex flex-col"
                      >
                        {/* Physical 3D Book Cover resting on shelf */}
                        <button
                          type="button"
                          onClick={() => onOpenBook(book.id)}
                          className="book-cover-card relative mx-auto w-full max-w-[210px] text-left focus:outline-none"
                        >
                          <div className="relative aspect-[2/3] w-full overflow-hidden rounded-r-xl rounded-l-[4px] bg-[#E5E5EA] shadow-[0_14px_28px_-10px_rgba(0,0,0,0.34),0_4px_10px_-2px_rgba(0,0,0,0.14)] ring-1 ring-black/10">
                            <img
                              src={book.coverPath}
                              alt={`Buchcover: ${book.title}`}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                            />
                            {/* Realistic 3D Book Spine Shadow & Crease */}
                            <div className="book-spine-overlay pointer-events-none absolute inset-y-0 left-0 w-5" />
                            {/* Specular Hover Sheen */}
                            <div className="book-sheen pointer-events-none absolute inset-0" />

                            {/* Status Plakette */}
                            <div className="absolute top-2.5 right-2.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-sm backdrop-blur-md ${
                                  effectiveStatus === 'completed'
                                    ? 'bg-[#16A34A]/92 text-white'
                                    : 'bg-[#1D1D1F]/88 text-white'
                                }`}
                              >
                                {effectiveStatus === 'completed' ? (
                                  <>
                                    <CheckCircle2 className="h-3 w-3" />
                                    Abgeschlossen
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="h-3 w-3 text-[#FBBF24]" />
                                    Lese ich gerade
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                          {/* Ground Contact Shadow */}
                          <div className="mx-3 mt-1.5 h-2 rounded-full bg-black/18 blur-md transition group-hover:bg-black/24" />
                        </button>

                        {/* Book Metadata Card */}
                        <div className="mt-3 flex flex-1 flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-4 shadow-xs">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                style={{ backgroundColor: book.accentSoft, color: book.accent }}
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold"
                              >
                                {book.source}
                              </span>
                              <span className="font-mono text-[10px] font-bold text-[#86868B]">
                                {book.year}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onOpenBook(book.id)}
                              className="mt-2 block text-left"
                            >
                              <h3 className="font-apple-display text-base leading-snug text-[#1D1D1F] transition group-hover:text-[#0071E3]">
                                {book.title}
                              </h3>
                              <p className="mt-0.5 text-xs font-semibold text-[#6E6E73]">
                                {book.author}
                              </p>
                            </button>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[11px] font-bold text-[#515154]">
                                <Cpu className="h-3 w-3 text-[#0071E3]" />
                                {book.systems.length} Systeme
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[11px] font-bold text-[#515154]">
                                <HelpCircle className="h-3 w-3 text-[#D97706]" />
                                {book.quizzes.length} Fragen
                              </span>
                            </div>
                          </div>

                          <div className="mt-3.5 space-y-2.5 border-t border-black/[0.06] pt-3">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-[11px] font-bold text-[#6E6E73]">
                                <span>Verinnerlicht</span>
                                <span className="tabular-nums text-[#1D1D1F]">{masteryPct}%</span>
                              </div>
                              <div className="h-1.5 overflow-hidden rounded-full bg-[#EFEFF4]">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${masteryPct}%`,
                                    backgroundColor: book.accent,
                                  }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onOpenBook(book.id)}
                                className="flex-1 rounded-full bg-[#1D1D1F] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0071E3]"
                              >
                                Öffnen
                              </button>
                              <button
                                type="button"
                                onClick={() => onQuizBook(book.id)}
                                className="rounded-full bg-[#F2F2F7] px-3 py-1.5 text-xs font-bold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
                                title="Dieses Buch direkt abfragen"
                              >
                                Quiz
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    )
                  })}
                </div>

                {/* Architectural Shelf Ledge */}
                <div className="bookshelf-ledge -mx-5 h-3.5 rounded-b-[32px] sm:-mx-8" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
