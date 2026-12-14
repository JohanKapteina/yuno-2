import type { StreakSettings, WeekdayIndex } from '../types/yuno'
import {
  SEALED_STREAK_RULES,
  isVerifiedCompletionType,
} from './streakIntegrity'
import type { VerifiedCompletionType } from './streakIntegrity'

export const DEFAULT_STREAK_SETTINGS: StreakSettings = {
  weekStartDay: 0, // Sonntag
  freezeRefillDay: SEALED_STREAK_RULES.freezeRefillWeekday, // 6 = Samstag (versiegelt)
  weeklyFreezesMax: SEALED_STREAK_RULES.weeklyFreezesMax, // 2 Freezes (versiegelt)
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

export const MONTH_NAMES_DE = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
] as const

export const ALL_WEEKDAYS: WeekdayIndex[] = [0, 1, 2, 3, 4, 5, 6]

export function getOrderedWeekdays(weekStartDay: WeekdayIndex = 0): WeekdayIndex[] {
  return Array.from({ length: 7 }, (_, i) => ((weekStartDay + i) % 7) as WeekdayIndex)
}

export function getLocalDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function parseLocalDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0)
}

export function addDays(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta, 12, 0, 0, 0)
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

export interface CalendarDayCell {
  key: string
  dayOfMonth: number
  inCurrentMonth: boolean
  isToday: boolean
  isFuture: boolean
  weekday: WeekdayIndex
}

/** Builds a full 6-row (42 cells) or 5-row month calendar grid aligned to `weekStartDay`. */
export function getMonthCalendarGrid(
  year: number,
  monthIndex: number,
  weekStartDay: WeekdayIndex = 0,
  now = new Date(),
): CalendarDayCell[] {
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
  const todayKey = getLocalDateKey(todayMid)
  const firstOfMonth = new Date(year, monthIndex, 1, 12, 0, 0, 0)
  const lastOfMonth = new Date(year, monthIndex + 1, 0, 12, 0, 0, 0)

  const leadingDays = (firstOfMonth.getDay() - weekStartDay + 7) % 7
  const totalVisible = leadingDays + lastOfMonth.getDate()
  const cellCount = totalVisible <= 35 ? 35 : 42
  const gridStart = addDays(firstOfMonth, -leadingDays)

  return Array.from({ length: cellCount }, (_, i) => {
    const d = addDays(gridStart, i)
    const key = getLocalDateKey(d)
    return {
      key,
      dayOfMonth: d.getDate(),
      inCurrentMonth: d.getMonth() === monthIndex && d.getFullYear() === year,
      isToday: key === todayKey,
      isFuture: d.getTime() > todayMid.getTime(),
      weekday: d.getDay() as WeekdayIndex,
    }
  })
}

export interface StreakSnapshot {
  streakDays: number
  lastActivityDate: string | null
  activeDates: string[]
  frozenDates: string[]
  streakResetDates?: string[]
  streakFreezesRemaining: number
  lastFreezeRefillDate: string | null
  streakSettings: StreakSettings
}

/**
 * Deterministically replays the ENTIRE streak timeline from `activeDates` using the sealed rules:
 * - Max 2 freezes per week (sealed)
 * - Refills every Saturday (sealed)
 * - Only consumes a freeze on a missed past day while a streak is active (`streakDays > 0`)
 * - Immediately resets `streakDays` to 0 once both freezes are exhausted and another day is missed
 * - Past days while `streakDays === 0` NEVER consume freezes and NEVER appear blue — they stay gray ("nichts gemacht")
 * - Automatically self-heals any stale/corrupted `streakDays` or bogus `frozenDates` from older versions or syncs
 */
export function reconcileStreakWithFreezes(
  input: StreakSnapshot,
  now = new Date(),
): StreakSnapshot {
  const sealedMax = SEALED_STREAK_RULES.weeklyFreezesMax
  const sealedRefillDay = SEALED_STREAK_RULES.freezeRefillWeekday

  const settings: StreakSettings = {
    weekStartDay: input.streakSettings?.weekStartDay ?? DEFAULT_STREAK_SETTINGS.weekStartDay,
    freezeRefillDay: sealedRefillDay,
    weeklyFreezesMax: sealedMax,
    dailyDoseTarget: input.streakSettings?.dailyDoseTarget ?? DEFAULT_STREAK_SETTINGS.dailyDoseTarget,
  }

  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
  const todayKey = getLocalDateKey(todayMid)
  const latestRefillKey = getMostRecentWeekdayKey(sealedRefillDay, todayMid)

  const rawActive = [...(input.activeDates ?? [])]
  if (input.lastActivityDate && rawActive.length === 0) {
    rawActive.push(input.lastActivityDate)
  }

  const activeDates = Array.from(new Set(rawActive))
    .filter((d) => typeof d === 'string' && d.length === 10 && d <= todayKey)
    .sort()

  if (activeDates.length === 0) {
    return {
      streakDays: 0,
      lastActivityDate: null,
      activeDates: [],
      frozenDates: [],
      streakResetDates: [],
      streakFreezesRemaining: sealedMax,
      lastFreezeRefillDate: latestRefillKey,
      streakSettings: settings,
    }
  }

  const activeSet = new Set(activeDates)
  const firstKey = activeDates[0]
  const firstDate = parseLocalDateKey(firstKey)

  let streakDays = 1
  let freezes = sealedMax
  let lastRefill = getMostRecentWeekdayKey(sealedRefillDay, firstDate)
  const frozenDates: string[] = []
  const streakResetDates: string[] = []

  let cursor = addDays(firstDate, 1)
  while (getLocalDateKey(cursor) <= todayKey) {
    const cKey = getLocalDateKey(cursor)

    // Sealed Saturday refill (6 = Samstag)
    if (cursor.getDay() === sealedRefillDay && lastRefill < cKey) {
      freezes = sealedMax
      lastRefill = cKey
    }

    if (activeSet.has(cKey)) {
      streakDays = streakDays > 0 ? streakDays + 1 : 1
    } else if (cKey < todayKey) {
      if (streakDays > 0) {
        if (freezes > 0) {
          freezes -= 1
          frozenDates.push(cKey)
        } else {
          // Sealed hard reset to 0 once both freezes are exhausted
          streakDays = 0
          streakResetDates.push(cKey)
        }
      }
      // If streakDays === 0: do NOT consume a freeze — leave day cleanly gray ("nichts gemacht")
    }

    cursor = addDays(cursor, 1)
  }

  return {
    streakDays,
    lastActivityDate: activeDates[activeDates.length - 1],
    activeDates,
    frozenDates,
    streakResetDates,
    streakFreezesRemaining: freezes,
    lastFreezeRefillDate: lastRefill,
    streakSettings: settings,
  }
}

/**
 * Credits a daily streak ONLY for a verified completed action (never on starting).
 */
export function applyVerifiedCompletion(
  input: StreakSnapshot,
  completionType: VerifiedCompletionType,
  now = new Date(),
): StreakSnapshot & { increased: boolean; previousStreakDays: number } {
  const reconciled = reconcileStreakWithFreezes(input, now)

  if (!isVerifiedCompletionType(completionType)) {
    return {
      ...reconciled,
      increased: false,
      previousStreakDays: reconciled.streakDays,
    }
  }

  const todayKey = getLocalDateKey(now)
  const previousStreakDays = reconciled.streakDays

  if (reconciled.activeDates.includes(todayKey)) {
    return {
      ...reconciled,
      streakDays: Math.max(1, reconciled.streakDays),
      lastActivityDate: todayKey,
      increased: false,
      previousStreakDays,
    }
  }

  const nextActive = Array.from(new Set([...reconciled.activeDates, todayKey])).sort()
  const recomputed = reconcileStreakWithFreezes(
    {
      ...reconciled,
      activeDates: nextActive,
      lastActivityDate: todayKey,
    },
    now,
  )

  return {
    ...recomputed,
    increased: true,
    previousStreakDays,
  }
}
