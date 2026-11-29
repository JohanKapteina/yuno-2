import { motion } from 'framer-motion'
import { Check, Flame, Snowflake, Sparkles } from 'lucide-react'
import { WEEKDAY_FULL_DE, getCurrentWeekDays } from '../../lib/streak'
import { useYunoStore } from '../../store/useYunoStore'

export function StreakWeekStrip() {
  const { state, streakSettings, freezesRemaining, triggerStreakPreview } = useYunoStore()
  const activeDates = state.activeDates ?? []
  const frozenDates = state.frozenDates ?? []
  const days = getCurrentWeekDays(streakSettings.weekStartDay)

  return (
    <button
      type="button"
      onClick={triggerStreakPreview}
      className="apple-card-hover group flex w-full flex-col justify-between rounded-3xl p-5 text-left"
      title="Gemeinsame Lernserie für Lektionen & Bibliothek ansehen"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3E6]">
            <motion.div
              animate={
                state.streakDays > 0
                  ? { scale: [1, 1.14, 0.98, 1.08, 1], rotate: [-2, 3, -2, 0] }
                  : { scale: [1, 1.05, 1] }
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
            <p className="font-apple-black text-2xl text-[#1D1D1F] tabular-nums">
              {state.streakDays} {state.streakDays === 1 ? 'Tag' : 'Tage'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-extrabold text-[#0284C7]"
            title={`Jeden ${WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]} auf ${streakSettings.weeklyFreezesMax} aufgefüllt`}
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

      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const isActive = activeDates.includes(day.key)
          const isFrozen = !isActive && frozenDates.includes(day.key)
          return (
            <div key={day.key} className="flex flex-col items-center gap-1">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold transition ${
                  isActive
                    ? 'bg-[#FF6B00] text-white'
                    : isFrozen
                      ? 'bg-[#E0F2FE] text-[#0284C7] ring-1 ring-[#38BDF8]/50'
                      : day.isToday
                        ? 'border-2 border-[#FF6B00]/60 bg-[#FFF3E6] text-[#FF6B00]'
                        : 'bg-[#F2F2F7] text-[#AEAEB2]'
                }`}
                title={isFrozen ? 'Durch Streak-Freeze geschützt' : undefined}
              >
                {isActive ? (
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                ) : isFrozen ? (
                  <Snowflake className="h-3.5 w-3.5" />
                ) : (
                  day.label[0]
                )}
              </motion.div>
              <span
                className={`text-[10px] font-semibold ${
                  day.isToday ? 'text-[#1D1D1F]' : 'text-[#86868B]'
                }`}
              >
                {day.label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] font-semibold text-[#86868B]">
        <span>Wochenstart: {WEEKDAY_FULL_DE[streakSettings.weekStartDay]}</span>
        <span>
          {streakSettings.weeklyFreezesMax} Freezes jeden{' '}
          {WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]}
        </span>
      </div>
    </button>
  )
}
