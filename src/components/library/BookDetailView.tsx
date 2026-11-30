import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Layers,
  Lightbulb,
  Play,
  Quote,
  Search,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useYunoStore } from '../../store/useYunoStore'
import type { BookDeepDiveContent, BookDefinition } from '../../types/yuno'

interface BookDetailViewProps {
  book: BookDefinition
  onBackToShelf: () => void
  onStartBookQuiz: (filter: { bookId: string; chapterId?: string; systemId?: string }) => void
}

type BookViewMode = 'chapters' | 'systems'

function DeepDiveSection({
  deepDive,
  accent,
  onQuizThisNode,
}: {
  deepDive: BookDeepDiveContent
  accent: string
  onQuizThisNode: () => void
}) {
  const VisualComponent = deepDive.visualization

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div className="mt-5 space-y-5 border-t border-black/[0.07] pt-5">
        {/* Primary Interactive System Visualization */}
        {VisualComponent && (
          <div className="rounded-3xl border border-black/[0.07] bg-[#F5F5F7] p-4 sm:p-6">
            {(deepDive.visualizationTitle || deepDive.visualizationHint) && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  {deepDive.visualizationTitle && (
                    <h4 className="font-apple-display text-base text-[#1D1D1F] sm:text-lg">
                      {deepDive.visualizationTitle}
                    </h4>
                  )}
                  {deepDive.visualizationHint && (
                    <p className="text-xs font-medium text-[#6E6E73]">
                      {deepDive.visualizationHint}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0071E3] shadow-2xs ring-1 ring-black/[0.05]">
                  <Sparkles className="h-3 w-3" />
                  Interaktives System
                </span>
              </div>
            )}
            <VisualComponent />
          </div>
        )}

        {/* Additional Interactive Visualizations when a chapter contains multiple systems */}
        {deepDive.extraVisualizations &&
          deepDive.extraVisualizations.map((extra) => {
            const ExtraComp = extra.component
            return (
              <div
                key={extra.title}
                className="rounded-3xl border border-black/[0.07] bg-[#F5F5F7] p-4 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-apple-display text-base text-[#1D1D1F] sm:text-lg">
                      {extra.title}
                    </h4>
                    {extra.hint && (
                      <p className="text-xs font-medium text-[#6E6E73]">{extra.hint}</p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0071E3] shadow-2xs ring-1 ring-black/[0.05]">
                    <Sparkles className="h-3 w-3" />
                    Interaktives System
                  </span>
                </div>
                <ExtraComp />
              </div>
            )
          })}

        {/* Practical Application Playbook */}
        <div className="rounded-2xl border border-black/[0.06] bg-[#FAFAFC] p-5">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#0071E3] uppercase">
            <Lightbulb className="h-4 w-4" />
            <span>Praxis-Anwendung · {deepDive.practicalApplication.title}</span>
          </div>
          <ol className="mt-3 space-y-2.5">
            {deepDive.practicalApplication.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm text-[#1D1D1F]">
                <span
                  style={{ backgroundColor: accent }}
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-extrabold text-white"
                >
                  {i + 1}
                </span>
                <span className="leading-relaxed font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Highlighted Passages / Quotes */}
        {deepDive.highlights.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#6E6E73] uppercase">
              <Quote className="h-3.5 w-3.5" />
              <span>Schlüsselsätze &amp; Markierungen ({deepDive.highlights.length})</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {deepDive.highlights.map((hl) => (
                <blockquote
                  key={hl.quote}
                  className="rounded-2xl border border-[#FDE68A]/70 bg-[#FFFDF5] p-4"
                >
                  <p className="text-sm leading-relaxed font-bold text-[#1D1D1F]">„{hl.quote}“</p>
                  {(hl.pageOrContext || hl.note) && (
                    <div className="mt-2 space-y-1 border-t border-[#FDE68A]/50 pt-2 text-xs">
                      {hl.pageOrContext && (
                        <div className="font-mono text-[11px] font-bold text-[#B45309]">
                          {hl.pageOrContext}
                        </div>
                      )}
                      {hl.note && <p className="text-[#515154]">{hl.note}</p>}
                    </div>
                  )}
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {/* Direct Quiz Trigger for this Chapter / System */}
        {deepDive.quizIds.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0071E3]/15 bg-[#F2F8FF] p-4">
            <div>
              <div className="text-xs font-extrabold text-[#0071E3]">
                Aktiver Abruf &amp; Spaced Repetition
              </div>
              <p className="text-xs font-medium text-[#515154]">
                {deepDive.quizIds.length}{' '}
                {deepDive.quizIds.length === 1 ? 'Wissensfrage gehört' : 'Wissensfragen gehören'}{' '}
                direkt zu diesem Baustein.
              </p>
            </div>
            <button
              type="button"
              onClick={onQuizThisNode}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#0077ED]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Diesen Baustein abfragen</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function BookDetailView({ book, onBackToShelf, onStartBookQuiz }: BookDetailViewProps) {
  const { state, toggleBookNodeMastered, setBookReadingStatus, enrollBookQuizzes } = useYunoStore()
  const [mode, setMode] = useState<BookViewMode>('systems')
  const [expandedId, setExpandedId] = useState<string | null>(book.systems[0]?.id ?? null)
  const [searchQuery, setSearchQuery] = useState('')

  const progress = state.bookProgress?.[book.id]
  const effectiveStatus = progress?.status ?? book.status
  const masteredSet = new Set(progress?.masteredNodeIds ?? [])
  const totalNodes = book.chapters.length + book.systems.length

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return book.chapters
    return book.chapters.filter((ch) => {
      const text = [
        ch.title,
        ch.subtitle,
        ch.oneLiner,
        ...ch.bullets,
        ...ch.deepDive.highlights.map((h) => `${h.quote} ${h.pageOrContext ?? ''} ${h.note ?? ''}`),
      ]
        .join(' ')
        .toLowerCase()
      return text.includes(q)
    })
  }, [book.chapters, searchQuery])

  const filteredSystems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return book.systems
    return book.systems.filter((sys) => {
      const text = [
        sys.title,
        sys.badge,
        sys.tagline,
        sys.oneLiner,
        ...sys.bullets,
        ...(sys.chapterContributions?.map((c) => `${c.chapterTitle} ${c.contribution}`) ?? []),
        ...sys.deepDive.highlights.map((h) => `${h.quote} ${h.pageOrContext ?? ''} ${h.note ?? ''}`),
      ]
        .join(' ')
        .toLowerCase()
      return text.includes(q)
    })
  }, [book.systems, searchQuery])

  const handleQuizFullBook = () => {
    enrollBookQuizzes(book)
    onStartBookQuiz({ bookId: book.id })
  }

  const handleQuizChapter = (chapterId: string) => {
    enrollBookQuizzes(book)
    onStartBookQuiz({ bookId: book.id, chapterId })
  }

  const handleQuizSystem = (systemId: string) => {
    enrollBookQuizzes(book)
    onStartBookQuiz({ bookId: book.id, systemId })
  }

  const jumpToSystem = (systemId: string) => {
    setMode('systems')
    setSearchQuery('')
    setExpandedId(systemId)
    setTimeout(() => {
      const el = document.getElementById(`book-node-${systemId}`)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToShelf}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1D1D1F] shadow-xs ring-1 ring-black/[0.06] transition hover:bg-[#F2F2F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Zurück zur Bücherwand</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setBookReadingStatus(
                book.id,
                effectiveStatus === 'completed' ? 'reading' : 'completed',
              )
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
              effectiveStatus === 'completed'
                ? 'bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]'
                : 'bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A]'
            }`}
            title="Lesestatus umschalten"
          >
            {effectiveStatus === 'completed' ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Abgeschlossen</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Lese ich gerade</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* =========================================================
          EBENE 1 — BUCH-OVERVIEW (IMMER GRIFFBEREIT GANZ OBEN)
         ========================================================= */}
      <section className="apple-card overflow-hidden rounded-[34px] p-6 sm:p-9">
        <div className="grid gap-7 lg:grid-cols-[200px_1fr]">
          <div className="mx-auto w-44 shrink-0 lg:mx-0 lg:w-full">
            <div className="relative aspect-[2/3] overflow-hidden rounded-r-2xl rounded-l-[5px] bg-[#E5E5EA] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.34)] ring-1 ring-black/10">
              <img
                src={book.coverPath}
                alt={`Buchcover: ${book.title}`}
                className="h-full w-full object-cover"
              />
              <div className="book-spine-overlay pointer-events-none absolute inset-y-0 left-0 w-5" />
            </div>

            <div className="mt-4 rounded-2xl bg-[#F5F5F7] p-3 text-center">
              <div className="font-apple-black text-xl text-[#1D1D1F] tabular-nums">
                {masteredSet.size} / {totalNodes}
              </div>
              <div className="text-[11px] font-bold text-[#6E6E73]">Bausteine verinnerlicht</div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{ backgroundColor: book.accentSoft, color: book.accent }}
                    className="rounded-full px-3 py-0.5 text-xs font-extrabold"
                  >
                    {book.source}
                  </span>
                  <span className="text-xs font-bold text-[#6E6E73]">
                    {book.author} · {book.year}
                  </span>
                </div>
                <h1 className="font-apple-black mt-2 text-3xl text-[#1D1D1F] sm:text-4xl">
                  {book.title}
                </h1>
                <p className="mt-1 text-sm font-semibold text-[#6E6E73] sm:text-base">
                  {book.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={handleQuizFullBook}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#0077ED]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Dieses Buch abfragen ({book.quizzes.length})</span>
              </button>
            </div>

            <div className="rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-5">
              <div className="text-[11px] font-extrabold tracking-wide text-[#0071E3] uppercase">
                Kernthese des Buches
              </div>
              <p className="mt-1.5 text-base leading-relaxed font-bold text-[#1D1D1F]">
                {book.coreThesis}
              </p>
            </div>

            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-wide text-[#6E6E73] uppercase">
                  Die {book.coreSystemsSummary.length} Grundsysteme auf einen Blick
                </span>
                <span className="text-[11px] font-semibold text-[#86868B]">
                  Klicken zum Direkt-Sprung
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {book.coreSystemsSummary.map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => jumpToSystem(sys.id)}
                    className="group flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-3.5 text-left transition hover:border-[#0071E3]/40 hover:bg-[#F7FBFF]"
                  >
                    <span
                      style={{ backgroundColor: book.accentSoft, color: book.accent }}
                      className="mt-0.5 shrink-0 rounded-xl px-2.5 py-1 font-mono text-[11px] font-extrabold"
                    >
                      {sys.badge}
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-[#1D1D1F] group-hover:text-[#0071E3]">
                        {sys.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-snug text-[#6E6E73]">{sys.tagline}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          EBENE 2 — DUAL-MODUS-SWITCH + EXPLIZITE SYSTEM-SUCHE
         ========================================================= */}
      <section className="space-y-3 rounded-3xl border border-black/[0.06] bg-white p-4 shadow-xs sm:p-6">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="text-xs font-extrabold tracking-wide text-[#86868B] uppercase">
              Struktur-Ansicht wählen
            </div>
            <p className="text-sm font-semibold text-[#515154]">
              {mode === 'chapters'
                ? 'Nach Kapiteln: Alles, was im jeweiligen Kapitel steht — inkl. aller enthaltenen Sinne, Systeme & Markierungen.'
                : 'Nach Sinn & Systemen: Geordnet nach Systemen statt Kapiteln — ergänzende Kapitel werden hier vereint dargestellt.'}
            </p>
          </div>

          <div className="inline-flex rounded-full bg-[#EFEFF4] p-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('chapters')
                setExpandedId(book.chapters[0]?.id ?? null)
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                mode === 'chapters'
                  ? 'bg-white text-[#1D1D1F] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Nach Kapiteln ({book.chapters.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('systems')
                setExpandedId(book.systems[0]?.id ?? null)
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                mode === 'systems'
                  ? 'bg-white text-[#1D1D1F] shadow-sm'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              <Cpu className="h-4 w-4" />
              <span>Nach Sinn &amp; Systemen ({book.systems.length})</span>
            </button>
          </div>
        </div>

        {/* Explicit System / Content Search Bar */}
        <div className="relative border-t border-black/[0.06] pt-3">
          <Search className="pointer-events-none absolute top-[calc(50%+6px)] left-3.5 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              mode === 'systems'
                ? 'Explizit nach einem System, Prinzip, Namen oder Zitat suchen (z. B. Bumerang, Lincoln, Skinner)…'
                : 'In den Kapiteln nach Thema, System oder Markierung suchen…'
            }
            className="w-full rounded-2xl border border-black/[0.08] bg-[#F5F5F7] py-2.5 pr-4 pl-10 text-xs font-semibold text-[#1D1D1F] placeholder:text-[#86868B] focus:border-[#0071E3] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* =========================================================
          EBENE 3 — STUFENLOSE TIEFE (GROB ↔ DETAIL DEEP-DIVE)
         ========================================================= */}
      <section className="space-y-4">
        {mode === 'chapters' ? (
          filteredChapters.length === 0 ? (
            <div className="apple-card rounded-3xl p-8 text-center text-sm font-semibold text-[#6E6E73]">
              Kein Kapitel für „{searchQuery}“ gefunden.
            </div>
          ) : (
            filteredChapters.map((chapter) => {
              const isOpen = expandedId === chapter.id
              const mastered = masteredSet.has(chapter.id)
              return (
                <article
                  id={`book-node-${chapter.id}`}
                  key={chapter.id}
                  className={`apple-card rounded-[28px] p-5 transition sm:p-7 ${
                    isOpen ? 'ring-2 ring-[#0071E3]/25' : ''
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#1D1D1F] px-3 py-0.5 font-mono text-[11px] font-extrabold text-white">
                          Kapitel {chapter.number}
                        </span>
                        {chapter.relatedSystemIds.map((sysId) => {
                          const sys = book.systems.find((s) => s.id === sysId)
                          if (!sys) return null
                          return (
                            <button
                              key={sysId}
                              type="button"
                              onClick={() => jumpToSystem(sysId)}
                              style={{ backgroundColor: book.accentSoft, color: book.accent }}
                              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold hover:opacity-80"
                              title="Zu diesem vereinten System springen"
                            >
                              <Layers className="h-3 w-3" />
                              Enthält: {sys.title}
                            </button>
                          )
                        })}
                      </div>

                      <div>
                        <h2 className="font-apple-black text-xl text-[#1D1D1F] sm:text-2xl">
                          {chapter.title}
                        </h2>
                        <p className="text-xs font-semibold text-[#6E6E73]">{chapter.subtitle}</p>
                      </div>

                      <p className="text-sm leading-relaxed font-bold text-[#1D1D1F]">
                        {chapter.oneLiner}
                      </p>

                      <ul className="grid gap-1.5 pt-1 sm:grid-cols-2">
                        {chapter.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed font-medium text-[#515154]"
                          >
                            <span
                              style={{ backgroundColor: book.accent }}
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                      <button
                        type="button"
                        onClick={() => toggleBookNodeMastered(book.id, chapter.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          mastered
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F2F2F7] text-[#6E6E73] hover:bg-[#E5E5EA]'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{mastered ? 'Verinnerlicht' : 'Abhaken'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : chapter.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                          isOpen
                            ? 'bg-[#1D1D1F] text-white'
                            : 'bg-[#E8F2FC] text-[#0071E3] hover:bg-[#D6E8FA]'
                        }`}
                      >
                        <span>{isOpen ? 'Deep-Dive schließen' : 'Deep-Dive & Systeme'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <DeepDiveSection
                        deepDive={chapter.deepDive}
                        accent={book.accent}
                        onQuizThisNode={() => handleQuizChapter(chapter.id)}
                      />
                    )}
                  </AnimatePresence>
                </article>
              )
            })
          )
        ) : filteredSystems.length === 0 ? (
          <div className="apple-card rounded-3xl p-8 text-center text-sm font-semibold text-[#6E6E73]">
            Kein System für „{searchQuery}“ gefunden.
          </div>
        ) : (
          filteredSystems.map((system) => {
            const isOpen = expandedId === system.id
            const mastered = masteredSet.has(system.id)
            return (
              <article
                id={`book-node-${system.id}`}
                key={system.id}
                className={`apple-card rounded-[28px] p-5 transition sm:p-7 ${
                  isOpen ? 'ring-2 ring-[#0071E3]/25' : ''
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ backgroundColor: book.accentSoft, color: book.accent }}
                        className="rounded-full px-3 py-0.5 font-mono text-[11px] font-extrabold"
                      >
                        {system.badge}
                      </span>
                      <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#515154]">
                        Vereint aus Kap. {system.chapterNumbers.join(' + ')}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-apple-black text-xl text-[#1D1D1F] sm:text-2xl">
                        {system.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#6E6E73]">{system.tagline}</p>
                    </div>

                    <p className="text-sm leading-relaxed font-bold text-[#1D1D1F]">
                      {system.oneLiner}
                    </p>

                    {/* Per-chapter contributions traceability (when Kap. 1 + Kap. 2 complement each other) */}
                    {system.chapterContributions && system.chapterContributions.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {system.chapterContributions.map((c) => (
                          <div
                            key={`${system.id}-ch-${c.chapterNumber}`}
                            className="rounded-xl border border-black/[0.06] bg-[#FAFAFC] px-3 py-1.5 text-[11px]"
                          >
                            <span className="font-extrabold text-[#1D1D1F]">
                              Kap. {c.chapterNumber} ({c.chapterTitle}):{' '}
                            </span>
                            <span className="font-medium text-[#515154]">{c.contribution}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="grid gap-1.5 pt-1 sm:grid-cols-2">
                      {system.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed font-medium text-[#515154]"
                        >
                          <span
                            style={{ backgroundColor: book.accent }}
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    <button
                      type="button"
                      onClick={() => toggleBookNodeMastered(book.id, system.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                        mastered
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#F2F2F7] text-[#6E6E73] hover:bg-[#E5E5EA]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{mastered ? 'Verinnerlicht' : 'Abhaken'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : system.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
                        isOpen
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-[#E8F2FC] text-[#0071E3] hover:bg-[#D6E8FA]'
                      }`}
                    >
                      <span>{isOpen ? 'Deep-Dive schließen' : 'Deep-Dive & Visualisierung'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <DeepDiveSection
                      deepDive={system.deepDive}
                      accent={book.accent}
                      onQuizThisNode={() => handleQuizSystem(system.id)}
                    />
                  )}
                </AnimatePresence>
              </article>
            )
          })
        )}
      </section>
    </div>
  )
}
