import type { StreakSettings, WeekdayIndex } from '../types/yuno'

export const DEFAULT_STREAK_SETTINGS: StreakSettings = {
  weekStartDay: 0, // Sonntag
  freezeRefillDay: 6, // Samstag
  weeklyFreezesMax: 2,
  dailyDoseTarget: 5,
}

export const WEEKDAY_SHORT_DE: Record<WeekdayIndex, string> = {
  0: 'So',
  1: 'Mo',
  2: 'Di',
  3: 'Mi',
  4: 'Do',
  5: 'Fr',
  6: 'Sa',
}

export const WEEKDAY_FULL_DE: Record<WeekdayIndex, string> = {
  0: 'Sonntag',
  1: 'Montag',
  2: 'Dienstag',
  3: 'Mittwoch',
  4: 'Donnerstag',
  5: 'Freitag',
  6: 'Samstag',
}

export const ALL_WEEKDAYS: WeekdayIndex[] = [0, 1, 2, 3, 4, 5, 6]

export function getLocalDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function parseLocalDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0)
}

export function addDays(date: Date, delta: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta, 12, 0, 0, 0)
  return next
}

/** Most recent calendar date <= `ref` matching `targetWeekday`. */
export function getMostRecentWeekdayKey(targetWeekday: WeekdayIndex, ref = new Date()): string {
  const refMid = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate(), 12, 0, 0, 0)
  const diff = (refMid.getDay() - targetWeekday + 7) % 7
  return getLocalDateKey(addDays(refMid, -diff))
}

/** Returns the 7 days of the current week starting on `weekStartDay` (default Sonntag). */
export function getCurrentWeekDays(
  weekStartDay: WeekdayIndex = 0,
  now = new Date(),
): Array<{ label: string; key: string; weekday: WeekdayIndex; isToday: boolean; isFuture: boolean }> {
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
  const todayKey = getLocalDateKey(todayMid)
  const offsetToStart = (todayMid.getDay() - weekStartDay + 7) % 7
  const weekStart = addDays(todayMid, -offsetToStart)

  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(weekStart, i)
    const weekday = d.getDay() as WeekdayIndex
    const key = getLocalDateKey(d)
    return {
      label: WEEKDAY_SHORT_DE[weekday],
      key,
      weekday,
      isToday: key === todayKey,
      isFuture: d.getTime() > todayMid.getTime(),
    }
  })
}

export interface StreakSnapshot {
  streakDays: number
  lastActivityDate: string | null
  activeDates: string[]
  frozenDates: string[]
  streakFreezesRemaining: number
  lastFreezeRefillDate: string | null
  streakSettings: StreakSettings
}

/**
 * Reconciles missed days since `lastActivityDate` against weekly Streak Freezes
 * and automatically refills freezes on `freezeRefillDay` (default Samstag -> 2 Freezes).
 */
export function reconcileStreakWithFreezes(
  input: StreakSnapshot,
  now = new Date(),
): StreakSnapshot {
  const settings: StreakSettings = {
    weekStartDay: input.streakSettings?.weekStartDay ?? DEFAULT_STREAK_SETTINGS.weekStartDay,
    freezeRefillDay: input.streakSettings?.freezeRefillDay ?? DEFAULT_STREAK_SETTINGS.freezeRefillDay,
    weeklyFreezesMax: input.streakSettings?.weeklyFreezesMax ?? DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
  }

  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
  const todayKey = getLocalDateKey(todayMid)
  const latestRefillKey = getMostRecentWeekdayKey(settings.freezeRefillDay, todayMid)

  let freezes =
    typeof input.streakFreezesRemaining === 'number'
      ? Math.max(0, Math.min(settings.weeklyFreezesMax, input.streakFreezesRemaining))
      : settings.weeklyFreezesMax
  let lastRefill = input.lastFreezeRefillDate ?? latestRefillKey
  const activeDates = [...(input.activeDates ?? [])]
  const frozenDates = [...(input.frozenDates ?? [])]
  let streakDays = input.streakDays

  // Walk day-by-day across any missed gap strictly between lastActivityDate and today
  if (input.lastActivityDate && streakDays > 0 && input.lastActivityDate < todayKey) {
    let cursor = addDays(parseLocalDateKey(input.lastActivityDate), 1)
    let broken = false

    while (getLocalDateKey(cursor) < todayKey) {
      const cKey = getLocalDateKey(cursor)
      if (cursor.getDay() === settings.freezeRefillDay && lastRefill < cKey) {
        freezes = settings.weeklyFreezesMax
        lastRefill = cKey
      }

      if (!activeDates.includes(cKey) && !frozenDates.includes(cKey)) {
        if (freezes > 0) {
          freezes -= 1
          frozenDates.push(cKey)
        } else {
          broken = true
          break
        }
      }
      cursor = addDays(cursor, 1)
    }

    if (broken) {
      streakDays = 0
    }
  }

  // Apply latest refill if today or an earlier refill day hasn't been applied yet
  if (!lastRefill || lastRefill < latestRefillKey) {
    freezes = settings.weeklyFreezesMax
    lastRefill = latestRefillKey
  }

  return {
    streakDays,
    lastActivityDate: input.lastActivityDate,
    activeDates: activeDates.slice(-45),
    frozenDates: frozenDates.slice(-45),
    streakFreezesRemaining: freezes,
    lastFreezeRefillDate: lastRefill,
    streakSettings: settings,
  }
}

/**
 * Records a unified daily learning action (from EITHER Lektionen OR Bibliothek OR Wiederholung).
 */
export function applyUnifiedActivity(
  input: StreakSnapshot,
  now = new Date(),
): StreakSnapshot & { increased: boolean } {
  const reconciled = reconcileStreakWithFreezes(input, now)
  const todayKey = getLocalDateKey(now)

  if (reconciled.activeDates.includes(todayKey)) {
    return {
      ...reconciled,
      streakDays: Math.max(1, reconciled.streakDays),
      lastActivityDate: todayKey,
      increased: false,
    }
  }

  const nextActive = [...reconciled.activeDates.slice(-44), todayKey]
  const nextStreak = reconciled.streakDays > 0 ? reconciled.streakDays + 1 : 1

  return {
    ...reconciled,
    streakDays: nextStreak,
    lastActivityDate: todayKey,
    activeDates: nextActive,
    increased: true,
  }
}
