import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  BookMarked,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Layers,
  Lock,
  ShieldCheck,
  Snowflake,
  Sparkles,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  MONTH_NAMES_DE,
  WEEKDAY_SHORT_DE,
  getLocalDateKey,
  getMonthCalendarGrid,
  getOrderedWeekdays,
  parseLocalDateKey,
} from '../../lib/streak'
import { verifyStreakIntegritySeal } from '../../lib/streakIntegrity'
import { useYunoStore } from '../../store/useYunoStore'
import type { DailyActivityKind } from '../../types/yuno'

const KIND_META: Record<DailyActivityKind, { label: string; color: string; bg: string }> = {
  'lesson-completed': { label: 'Lektion', color: '#0071E3', bg: '#E8F2FC' },
  'review-completed': { label: 'Wiederholung', color: '#7C3AED', bg: '#F3E8FF' },
  'book-node-completed': { label: 'Buch-Baustein', color: '#15803D', bg: '#DCFCE7' },
  'book-status-completed': { label: 'Buch fertig', color: '#0F766E', bg: '#CCFBF1' },
  'book-added': { label: 'Neues Buch', color: '#B45309', bg: '#FEF3C7' },
}

export function StreakCalendarModal() {
  const {
    state,
    streakSettings,
    freezesRemaining,
    isTodayCompleted,
    streakCalendarOpen,
    closeStreakCalendar,
  } = useYunoStore()

  const now = new Date()
  const todayKey = getLocalDateKey(now)

  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const [slideDir, setSlideDir] = useState<1 | -1>(1)
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey)

  const sealReport = useMemo(() => verifyStreakIntegritySeal(), [])

  const activeSet = useMemo(() => new Set(state.activeDates ?? []), [state.activeDates])
  const frozenSet = useMemo(() => new Set(state.frozenDates ?? []), [state.frozenDates])
  const resetSet = useMemo(() => new Set(state.streakResetDates ?? []), [state.streakResetDates])
  const activityLog = state.activityLog ?? {}

  const orderedWeekdays = useMemo(
    () => getOrderedWeekdays(streakSettings.weekStartDay),
    [streakSettings.weekStartDay],
  )

  const gridCells = useMemo(
    () => getMonthCalendarGrid(viewYear, viewMonth, streakSettings.weekStartDay),
    [viewYear, viewMonth, streakSettings.weekStartDay],
  )

  const monthStats = useMemo(() => {
    const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`
    let active = 0
    let frozen = 0
    for (const d of activeSet) if (d.startsWith(prefix)) active += 1
    for (const d of frozenSet) if (d.startsWith(prefix)) frozen += 1
    return { active, frozen }
  }, [activeSet, frozenSet, viewYear, viewMonth])

  const goMonth = (delta: number) => {
    setSlideDir(delta >= 0 ? 1 : -1)
    const next = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(next.getFullYear())
    setViewMonth(next.getMonth())
  }

  const goYear = (delta: number) => {
    setSlideDir(delta >= 0 ? 1 : -1)
    setViewYear((y) => y + delta)
  }

  const jumpToday = () => {
    const t = new Date()
    setSlideDir(1)
    setViewYear(t.getFullYear())
    setViewMonth(t.getMonth())
    setSelectedDateKey(getLocalDateKey(t))
  }

  const selectedEntries = activityLog[selectedDateKey] ?? []
  const selectedIsActive = activeSet.has(selectedDateKey)
  const selectedIsFrozen = !selectedIsActive && frozenSet.has(selectedDateKey)
  const selectedIsReset = resetSet.has(selectedDateKey)
  const selectedIsToday = selectedDateKey === todayKey
  const selectedDateObj = parseLocalDateKey(selectedDateKey)
  const formattedSelectedDate = selectedDateObj.toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <AnimatePresence>
      {streakCalendarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeStreakCalendar}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="apple-card flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[32px]"
          >
            {/* Top Hero Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] bg-gradient-to-r from-[#FFF7ED] via-white to-[#F0F9FF] px-6 py-5">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-[#FF9500] to-[#FF5E00] text-white shadow-md">
                  <motion.div
                    animate={{ scale: [1, 1.14, 0.96, 1.08, 1], rotate: [-2, 3, -2, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <Flame className="h-6 w-6 fill-white text-white" />
                  </motion.div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-apple-black text-2xl text-[#1D1D1F] tabular-nums">
                      {state.streakDays} {state.streakDays === 1 ? 'Tag' : 'Tage'} Streak
                    </h2>
                    {!isTodayCompleted && (
                      <motion.span
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                        className="rounded-full bg-[#FFF3E6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#D95300] ring-1 ring-[#FF6B00]/30"
                      >
                        Heute +1 bereit
                      </motion.span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#6E6E73]">
                    Kalender über alle Monate &amp; Jahre · Klicke jeden Tag für Details
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-extrabold text-[#0284C7]">
                  <Snowflake className="h-3.5 w-3.5" />
                  {freezesRemaining}/2 Freezes (Sa)
                </span>
                <button
                  type="button"
                  onClick={closeStreakCalendar}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#515154] transition hover:bg-[#E5E5EA]"
                  aria-label="Kalender schließen"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Next Day Banner when today is still open */}
              {!isTodayCompleted && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-dashed border-[#FF6B00]/45 bg-[#FFF7ED] px-4 py-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold text-[#9A3412]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6B00] font-mono text-[11px] font-black text-white">
                      +1
                    </span>
                    <span>
                      <strong>Hier kommt dein neuer Tag hin:</strong> Schließe heute eine Lektion,
                      Wiederholung oder einen Buch-Baustein ab, um Tag{' '}
                      <strong>{state.streakDays + 1}</strong> freizuschalten!
                    </span>
                  </div>
                </div>
              )}

              {/* Year & Month Navigator */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goYear(-1)}
                    className="rounded-full bg-[#F2F2F7] px-2.5 py-1.5 text-xs font-bold text-[#515154] transition hover:bg-[#E5E5EA]"
                    title="Vorheriges Jahr"
                  >
                    « {viewYear - 1}
                  </button>
                  <button
                    type="button"
                    onClick={() => goMonth(-1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
                    title="Vorheriger Monat"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-[148px] text-center font-apple-display text-base text-[#1D1D1F]">
                    {MONTH_NAMES_DE[viewMonth]} {viewYear}
                  </div>
                  <button
                    type="button"
                    onClick={() => goMonth(1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
                    title="Nächster Monat"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goYear(1)}
                    className="rounded-full bg-[#F2F2F7] px-2.5 py-1.5 text-xs font-bold text-[#515154] transition hover:bg-[#E5E5EA]"
                    title="Nächstes Jahr"
                  >
                    {viewYear + 1} »
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-bold text-[#515154]">
                    {monthStats.active} aktiv · {monthStats.frozen} Freeze
                  </span>
                  <button
                    type="button"
                    onClick={jumpToday}
                    className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FC] px-3 py-1.5 text-xs font-bold text-[#0071E3] transition hover:bg-[#D6E9FA]"
                  >
                    <CalendarDays className="h-3.5 w-3.5" />
                    Heute
                  </button>
                </div>
              </div>

              {/* Weekday Headers */}
              <div>
                <div className="mb-1.5 grid grid-cols-7 gap-1.5 text-center">
                  {orderedWeekdays.map((wd) => (
                    <div
                      key={wd}
                      className={`text-[11px] font-extrabold ${
                        wd === 6 ? 'text-[#0284C7]' : 'text-[#86868B]'
                      }`}
                    >
                      {WEEKDAY_SHORT_DE[wd]}
                      {wd === 6 ? ' ❄' : ''}
                    </div>
                  ))}
                </div>

                {/* Animated Month Grid */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${viewYear}-${viewMonth}`}
                    initial={{ opacity: 0, x: slideDir * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDir * -24 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="grid grid-cols-7 gap-1.5"
                  >
                    {gridCells.map((cell) => {
                      const isActive = activeSet.has(cell.key)
                      const isFrozen = !isActive && frozenSet.has(cell.key)
                      const isReset = resetSet.has(cell.key)
                      const isSelected = cell.key === selectedDateKey
                      const entriesCount = (activityLog[cell.key] ?? []).length
                      const isTodayTarget = cell.isToday && !isActive

                      return (
                        <motion.button
                          key={cell.key}
                          type="button"
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setSelectedDateKey(cell.key)}
                          className={`relative flex h-12 flex-col items-center justify-center rounded-2xl text-xs font-extrabold transition ${
                            !cell.inCurrentMonth ? 'opacity-35' : ''
                          } ${
                            isActive
                              ? 'bg-[#FF6B00] text-white shadow-xs'
                              : isFrozen
                                ? 'bg-[#E0F2FE] text-[#0284C7] ring-1 ring-[#38BDF8]/50'
                                : isTodayTarget
                                  ? 'border-2 border-dashed border-[#FF6B00] bg-[#FFF7ED] text-[#D95300]'
                                  : cell.isFuture
                                    ? 'bg-[#FAFAFC] text-[#C7C7CC]'
                                    : 'bg-[#F5F5F7] text-[#3A3A3C] hover:bg-[#EBEBF0]'
                          } ${isSelected ? 'ring-2 ring-[#0071E3] ring-offset-2' : ''}`}
                        >
                          {isTodayTarget && (
                            <motion.span
                              animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.15, 0.55] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#FF6B00]"
                            />
                          )}

                          <span className="tabular-nums">{cell.dayOfMonth}</span>

                          <div className="mt-0.5 flex items-center gap-0.5">
                            {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                            {isFrozen && <Snowflake className="h-3 w-3" />}
                            {isTodayTarget && (
                              <span className="font-mono text-[9px] font-black text-[#FF6B00]">
                                +1
                              </span>
                            )}
                            {isReset && !isActive && !isFrozen && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#DC2626]"
                                title="Streak zurückgesetzt"
                              />
                            )}
                            {entriesCount > 1 && (
                              <span className="font-mono text-[9px] font-black opacity-90">
                                ·{entriesCount}
                              </span>
                            )}
                          </div>
                        </motion.button>
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Selected Day Detail Card */}
              <motion.div
                key={selectedDateKey}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-black/[0.07] bg-[#FAFAFC] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold tracking-wide text-[#86868B] uppercase">
                      Tagesprotokoll
                    </div>
                    <h3 className="text-sm font-extrabold text-[#1D1D1F]">
                      {formattedSelectedDate}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                      selectedIsActive
                        ? 'bg-[#FFF3E6] text-[#D95300]'
                        : selectedIsFrozen
                          ? 'bg-[#E0F2FE] text-[#0284C7]'
                          : selectedIsToday
                            ? 'bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#FF6B00]/30'
                            : selectedIsReset
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : 'bg-[#F2F2F7] text-[#6E6E73]'
                    }`}
                  >
                    {selectedIsActive ? (
                      <>
                        <Flame className="h-3 w-3 fill-[#FF6B00] text-[#FF6B00]" />
                        Streak-Tag gesichert
                      </>
                    ) : selectedIsFrozen ? (
                      <>
                        <Snowflake className="h-3 w-3" />
                        Durch Streak-Freeze gerettet
                      </>
                    ) : selectedIsToday ? (
                      <>+1 · Hier kommt dein neuer Tag hin</>
                    ) : selectedIsReset ? (
                      <>
                        <AlertTriangle className="h-3 w-3" />
                        Streak zurückgesetzt (0 Freezes)
                      </>
                    ) : (
                      <>Kein Abschluss</>
                    )}
                  </span>
                </div>

                {selectedEntries.length > 0 ? (
                  <div className="mt-3 space-y-2">
                    {selectedEntries.map((entry) => {
                      const meta = KIND_META[entry.kind] ?? KIND_META['lesson-completed']
                      const timeStr = new Date(entry.timestamp).toLocaleTimeString('de-DE', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                      return (
                        <div
                          key={entry.id}
                          className="flex items-start justify-between gap-3 rounded-xl bg-white p-3 ring-1 ring-black/[0.05]"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                style={{ backgroundColor: meta.bg, color: meta.color }}
                                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                              >
                                {entry.kind === 'lesson-completed' ? (
                                  <Compass className="h-2.5 w-2.5" />
                                ) : entry.kind === 'review-completed' ? (
                                  <Layers className="h-2.5 w-2.5" />
                                ) : (
                                  <BookMarked className="h-2.5 w-2.5" />
                                )}
                                {meta.label}
                              </span>
                              <span className="font-mono text-[10px] font-semibold text-[#86868B]">
                                {timeStr} Uhr
                              </span>
                            </div>
                            <p className="text-xs font-extrabold text-[#1D1D1F]">{entry.title}</p>
                            {entry.detail && (
                              <p className="text-[11px] font-medium text-[#6E6E73]">
                                {entry.detail}
                              </p>
                            )}
                          </div>
                          {entry.xp > 0 && (
                            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#E8F2FC] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#0071E3]">
                              <Sparkles className="h-2.5 w-2.5" />+{entry.xp} XP
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="mt-2.5 text-xs leading-relaxed font-medium text-[#6E6E73]">
                    {selectedIsActive
                      ? 'Historischer Streak-Tag aus deinem bisherigen Lernverlauf (vor Einführung des Minuten-Protokolls).'
                      : selectedIsToday
                        ? 'Noch kein abgeschlossenes Ergebnis heute. Schließe eine Lektion, eine Wiederholungs-Sitzung oder einen Buch-Baustein ab — dann rastet der heutige Tag animiert ein!'
                        : selectedIsFrozen
                          ? 'An diesem Tag wurde automatisch 1 deiner 2 wöchentlichen Streak-Freezes eingesetzt.'
                          : 'An diesem Datum wurde keine abgeschlossene Aktivität verzeichnet.'}
                  </p>
                )}
              </motion.div>

              {/* Tamper-Evident Verifiable Streak Rule Stamp */}
              <div
                className={`rounded-2xl border p-4 ${
                  sealReport.verified
                    ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                    : 'border-[#FECACA] bg-[#FEF2F2]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#14532D]">
                    <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                    <span>Prüfbarer Streak-Regel-Stempel</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#15803D] ring-1 ring-[#86EFAC]">
                    <Lock className="h-2.5 w-2.5" />
                    {sealReport.sealId} · {sealReport.verified ? 'VERIFIZIERT ✓' : 'ABWEICHUNG!'}
                  </span>
                </div>
                <div className="mt-2.5 grid gap-1.5 sm:grid-cols-3">
                  {sealReport.checks.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-1.5 rounded-xl bg-white/80 px-2.5 py-1.5 text-[11px] font-bold text-[#14532D]"
                    >
                      <Check className="h-3 w-3 shrink-0 text-[#16A34A]" />
                      <span>{c.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
