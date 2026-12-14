import { motion } from 'framer-motion'
import { CalendarDays, Check, Flame, Snowflake, Sparkles } from 'lucide-react'
import { WEEKDAY_FULL_DE, getCurrentWeekDays } from '../../lib/streak'
import { useYunoStore } from '../../store/useYunoStore'

export function StreakWeekStrip() {
  const {
    state,
    streakSettings,
    freezesRemaining,
    isTodayCompleted,
    openStreakCalendar,
  } = useYunoStore()
  const activeDates = state.activeDates ?? []
  const frozenDates = state.frozenDates ?? []
  const resetDates = state.streakResetDates ?? []
  const days = getCurrentWeekDays(streakSettings.weekStartDay)

  const todayIdx = days.findIndex((d) => d.isToday)
  const nextTargetIdx = isTodayCompleted
    ? todayIdx >= 0 && todayIdx < 6
      ? todayIdx + 1
      : -1
    : todayIdx

  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.992 }}
      onClick={openStreakCalendar}
      className="apple-card-hover group flex w-full flex-col justify-between rounded-3xl p-5 text-left"
      title="Streak-Kalender über alle Monate & Jahre öffnen"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3E6]">
            {!isTodayCompleted && (
              <motion.span
                animate={{ scale: [1, 1.28, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#FF6B00]"
              />
            )}
            <motion.div
              animate={
                state.streakDays > 0
                  ? { scale: [1, 1.14, 0.98, 1.08, 1], rotate: [-2, 3, -2, 0] }
                  : { scale: [1, 1.06, 1] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Flame
                className={`h-6 w-6 ${
                  state.streakDays > 0
                    ? 'fill-[#FF6B00] text-[#FF6B00]'
                    : 'text-[#FF9500]'
                }`}
              />
            </motion.div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-wide text-[#86868B] uppercase">
              Lernserie · Lektionen &amp; Bücher
            </p>
            <div className="flex items-baseline gap-2">
              <p className="font-apple-black text-2xl text-[#1D1D1F] tabular-nums">
                {state.streakDays} {state.streakDays === 1 ? 'Tag' : 'Tage'}
              </p>
              {!isTodayCompleted && (
                <span className="rounded-full bg-[#FFF3E6] px-2 py-0.5 text-[10px] font-extrabold text-[#D95300]">
                  → Tag {state.streakDays + 1} bereit
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
              freezesRemaining === 0
                ? 'bg-[#FEE2E2] text-[#B91C1C] ring-1 ring-[#FCA5A5]'
                : 'bg-[#E0F2FE] text-[#0284C7]'
            }`}
            title={
              freezesRemaining === 0
                ? '0/2 Streak-Freezes übrig — bei verpasstem Tag sofort Reset auf 0! Aufladung Samstag.'
                : 'Jeden Samstag auf 2 Streak-Freezes aufgefüllt (versiegelt)'
            }
          >
            <Snowflake className="h-3 w-3" />
            <span className="tabular-nums">
              {freezesRemaining}/{streakSettings.weeklyFreezesMax}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FC] px-2.5 py-1 text-[11px] font-extrabold text-[#0071E3]">
            <Sparkles className="h-3 w-3" />
            <span className="tabular-nums">{state.xp.toLocaleString('de-DE')} XP</span>
          </span>
        </div>
      </div>

      {/* 7-Day Animated Strip with explicit "Hier kommt dein neuer Tag hin" slot */}
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {days.map((day, idx) => {
          const isActive = activeDates.includes(day.key)
          const isFrozen = !isActive && frozenDates.includes(day.key)
          const isReset = !isActive && !isFrozen && resetDates.includes(day.key)
          const isMissed = !isActive && !isFrozen && !isReset && !day.isFuture && !day.isToday
          const isNextSlot = idx === nextTargetIdx && !isActive

          return (
            <div key={day.key} className="flex flex-col items-center gap-1">
              <div className="relative">
                {isNextSlot && (
                  <motion.span
                    animate={{ scale: [1, 1.32, 1], opacity: [0.65, 0, 0.65] }}
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-0.5 rounded-full border-2 border-[#FF6B00]"
                  />
                )}
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-extrabold transition ${
                    isActive
                      ? 'bg-[#FF6B00] text-white shadow-xs'
                      : isFrozen
                        ? 'bg-[#E0F2FE] text-[#0284C7] ring-1 ring-[#38BDF8]/50'
                        : isReset
                          ? 'bg-[#FEE2E2] text-[#B91C1C] ring-1 ring-[#FCA5A5]'
                          : isNextSlot
                            ? 'border-2 border-dashed border-[#FF6B00] bg-[#FFF7ED] text-[#D95300]'
                            : isMissed
                              ? 'bg-[#E5E5EA] text-[#8E8E93]'
                              : 'bg-[#F2F2F7] text-[#AEAEB2]'
                  }`}
                  title={
                    isFrozen
                      ? 'Durch Streak-Freeze geschützt'
                      : isReset
                        ? '0 Freezes übrig → Streak auf 0 zurückgesetzt'
                        : isMissed
                          ? 'Nichts gemacht (kein Abschluss & kein Freeze)'
                          : isNextSlot
                            ? day.isToday
                              ? 'Hier kommt dein heutiger Streak-Tag hin!'
                              : 'Hier kommt morgen dein nächster Streak-Tag hin!'
                            : undefined
                  }
                >
                  {isActive ? (
                    <Check className="h-4 w-4 stroke-[3]" />
                  ) : isFrozen ? (
                    <Snowflake className="h-3.5 w-3.5" />
                  ) : isReset ? (
                    <span className="font-mono text-[10px] font-black">0</span>
                  ) : isNextSlot ? (
                    <span className="font-mono text-[10px] font-black">+1</span>
                  ) : isMissed ? (
                    <span className="font-mono text-xs font-black">—</span>
                  ) : (
                    day.label[0]
                  )}
                </motion.div>
              </div>
              <span
                className={`text-[10px] font-bold ${
                  day.isToday
                    ? 'text-[#FF6B00]'
                    : isNextSlot
                      ? 'text-[#1D1D1F]'
                      : 'text-[#86868B]'
                }`}
              >
                {day.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Next Day Prompt + Calendar CTA */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.05] pt-2.5 text-[11px]">
        <span className="font-semibold text-[#515154]">
          {!isTodayCompleted ? (
            <>
              <strong className="text-[#D95300]">Heute +1:</strong> Abschluss sichert Tag{' '}
              {state.streakDays + 1}
            </>
          ) : (
            <>
              <strong className="text-[#15803D]">Heute erledigt ✓</strong> · 2 Freezes jeden{' '}
              {WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]}
            </>
          )}
        </span>
        <span className="inline-flex items-center gap-1 font-extrabold text-[#0071E3] group-hover:underline">
          <CalendarDays className="h-3.5 w-3.5" />
          Kalender öffnen
        </span>
      </div>
    </motion.button>
  )
}
