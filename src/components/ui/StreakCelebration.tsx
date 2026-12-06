import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Check, Flame, Snowflake, Sparkles, X } from 'lucide-react'
import { WEEKDAY_FULL_DE, getCurrentWeekDays } from '../../lib/streak'
import { useYunoStore } from '../../store/useYunoStore'

const SPARKS = [
  { x: -86, y: -62, delay: 0.08, color: '#FF6B00', size: 10 },
  { x: 92, y: -56, delay: 0.14, color: '#FF9500', size: 9 },
  { x: -102, y: 14, delay: 0.2, color: '#0071E3', size: 8 },
  { x: 104, y: 18, delay: 0.12, color: '#FF3B30', size: 10 },
  { x: -62, y: -98, delay: 0.18, color: '#FFCC00', size: 11 },
  { x: 66, y: -94, delay: 0.1, color: '#34C759', size: 9 },
  { x: -48, y: 68, delay: 0.24, color: '#AF52DE', size: 8 },
  { x: 52, y: 64, delay: 0.22, color: '#38BDF8', size: 9 },
]

export function StreakCelebration() {
  const {
    celebration,
    dismissCelebration,
    openStreakCalendar,
    state,
    streakSettings,
    freezesRemaining,
  } = useYunoStore()
  const activeDates = state.activeDates ?? []
  const frozenDates = state.frozenDates ?? []
  const week = getCurrentWeekDays(streakSettings.weekStartDay)

  return (
    <AnimatePresence>
      {celebration && (
        <motion.div
          key={celebration.nonce}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissCelebration}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/28 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="apple-card relative w-full max-w-md overflow-hidden rounded-[32px] p-8 text-center"
          >
            <button
              type="button"
              onClick={dismissCelebration}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#6E6E73] transition hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
              aria-label="Schließen"
            >
              <X className="h-4 w-4" />
            </button>

            {celebration.isNewDay && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.08, type: 'spring', stiffness: 340 }}
                className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E6] px-3 py-1 text-xs font-extrabold text-[#D95300] ring-1 ring-[#FF6B00]/25"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FF6B00]" />
                Neuer Streak-Tag freigeschaltet!
              </motion.div>
            )}

            {/* Animated Flame Hero + Expanding Shockwave Rings */}
            <div className="relative mx-auto mt-1 flex h-36 w-36 items-center justify-center">
              <motion.div
                initial={{ scale: 0.4, opacity: 0.8 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.95, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-2 rounded-full border-4 border-[#FF6B00]"
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.92, 1.26, 0.92], opacity: [0.34, 0.08, 0.34] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#FF6B00]/30 to-[#FFCC00]/30"
              />
              <motion.div
                initial={{ scale: 0.45, rotate: -14, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 14 }}
                className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#FF9500] to-[#FF5E00] shadow-[0_18px_40px_-8px_rgba(255,107,0,0.6)]"
              >
                <motion.div
                  animate={{ scale: [1, 1.14, 0.96, 1.1, 1], rotate: [-3, 4, -2, 2, 0] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Flame className="h-12 w-12 fill-white text-white" />
                </motion.div>
              </motion.div>

              {SPARKS.map((sp, i) => (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x: sp.x, y: sp.y, scale: [0, 1.25, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.05, delay: sp.delay, ease: 'easeOut' }}
                  style={{ backgroundColor: sp.color, width: sp.size, height: sp.size }}
                  className="pointer-events-none absolute rounded-full"
                />
              ))}
            </div>

            {/* Slot-Machine Rolling Counter: previous -> new */}
            <div className="mt-3">
              <div className="relative mx-auto flex h-16 items-center justify-center overflow-hidden">
                {celebration.isNewDay && celebration.previousStreakDays < celebration.streakDays ? (
                  <>
                    <motion.span
                      initial={{ y: 0, opacity: 1 }}
                      animate={{ y: -56, opacity: 0 }}
                      transition={{ duration: 0.45, delay: 0.25, ease: 'easeInOut' }}
                      className="font-apple-black absolute text-5xl text-[#AEAEB2] tabular-nums"
                    >
                      {celebration.previousStreakDays}{' '}
                      {celebration.previousStreakDays === 1 ? 'Tag' : 'Tage'}
                    </motion.span>
                    <motion.span
                      initial={{ y: 56, opacity: 0, scale: 0.85 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                        delay: 0.32,
                      }}
                      className="font-apple-black text-5xl text-[#1D1D1F] tabular-nums sm:text-6xl"
                    >
                      {celebration.streakDays} {celebration.streakDays === 1 ? 'Tag' : 'Tage'}
                    </motion.span>
                  </>
                ) : (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="font-apple-black text-5xl text-[#1D1D1F] tabular-nums sm:text-6xl"
                  >
                    {celebration.streakDays} {celebration.streakDays === 1 ? 'Tag' : 'Tage'}
                  </motion.span>
                )}
              </div>

              <p className="mt-1 text-base font-extrabold tracking-tight text-[#FF6B00]">
                +{celebration.earnedXp} XP · Gemeinsame Lernserie
              </p>
              <p className="mt-1 text-sm text-[#6E6E73]">{celebration.reason}</p>
            </div>

            {/* 7-Day Animated Strip showing Today locking in + Tomorrow's next target slot */}
            <div className="mt-6 grid grid-cols-7 gap-2 rounded-2xl bg-[#F5F5F7] p-3">
              {week.map((day, i) => {
                const done = activeDates.includes(day.key)
                const frozen = !done && frozenDates.includes(day.key)
                const prevDayIsToday = i > 0 && week[i - 1].isToday && activeDates.includes(week[i - 1].key)
                return (
                  <div key={day.key} className="flex flex-col items-center gap-1.5">
                    <motion.div
                      initial={day.isToday && celebration.isNewDay ? { scale: 0.4, rotate: -20 } : { scale: 0.85 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        delay: day.isToday ? 0.45 : 0.12 + i * 0.035,
                        type: 'spring',
                        stiffness: 360,
                        damping: 18,
                      }}
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        done
                          ? 'bg-[#FF6B00] text-white shadow-sm'
                          : frozen
                            ? 'bg-[#E0F2FE] text-[#0284C7] ring-1 ring-[#38BDF8]/50'
                            : prevDayIsToday
                              ? 'border-2 border-dashed border-[#FF6B00]/60 bg-white text-[#FF6B00]'
                              : 'bg-white text-[#AEAEB2]'
                      }`}
                    >
                      {done ? (
                        <Check className="h-4 w-4 stroke-[3]" />
                      ) : frozen ? (
                        <Snowflake className="h-4 w-4" />
                      ) : prevDayIsToday ? (
                        <span className="font-mono text-[10px] font-black">+1</span>
                      ) : (
                        day.label[0]
                      )}
                    </motion.div>
                    <span
                      className={`text-[10px] font-bold ${
                        day.isToday ? 'text-[#FF6B00]' : 'text-[#86868B]'
                      }`}
                    >
                      {day.label}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-extrabold text-[#0284C7]">
                <Snowflake className="h-3.5 w-3.5" />
                <span>
                  {freezesRemaining}/{streakSettings.weeklyFreezesMax} Freezes · Refill:{' '}
                  {WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FC] px-3.5 py-1 text-xs font-bold text-[#0071E3]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{state.xp.toLocaleString('de-DE')} XP gesamt</span>
              </div>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  dismissCelebration()
                  openStreakCalendar()
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F2F2F7] py-3 text-xs font-bold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
              >
                <CalendarDays className="h-4 w-4 text-[#0071E3]" />
                Kalender ansehen
              </button>
              <button
                type="button"
                onClick={dismissCelebration}
                className="rounded-full bg-[#1D1D1F] py-3 text-xs font-bold text-white transition hover:bg-[#3A3A3C]"
              >
                Weiterlernen
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
