import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BOOKS, getBookById } from '../books/registry'
import { LESSONS } from '../lessons/registry'
import {
  mergeYunoStates,
  pullVercelCloudState,
  pushVercelCloudState,
} from '../lib/cloudSync'
import type { CloudSyncStatus } from '../lib/cloudSync'
import { buildDailyDosePlan } from '../lib/dailyDose'
import type { DailyDosePlan } from '../lib/dailyDose'
import { resolveQuizCardById } from '../lib/quizLookup'
import { calculateNextReview, createInitialReviewCard, isCardDue } from '../lib/sm2'
import type { ReviewQuality } from '../lib/sm2'
import {
  DEFAULT_STREAK_SETTINGS,
  applyVerifiedCompletion,
  getLocalDateKey,
  getMostRecentWeekdayKey,
  reconcileStreakWithFreezes,
} from '../lib/streak'
import { SEALED_STREAK_RULES } from '../lib/streakIntegrity'
import type {
  BookDefinition,
  BookProgress,
  BookReadingStatus,
  DailyActivityEntry,
  DailyActivityKind,
  LessonDefinition,
  ReviewCardState,
  StreakSettings,
  WeekdayIndex,
  YunoPersistedState,
} from '../types/yuno'

export { getLocalDateKey }

const STORAGE_KEY = 'yuno2_state_v1'

function createInitialCatalogCards(
  existingCards: Record<string, ReviewCardState> = {},
): Record<string, ReviewCardState> {
  const nextCards: Record<string, ReviewCardState> = { ...existingCards }

  for (const lesson of LESSONS) {
    for (const quiz of lesson.quizzes) {
      if (!nextCards[quiz.id]) {
        nextCards[quiz.id] = {
          ...createInitialReviewCard(quiz.id, lesson.id, lesson.categoryId, false),
          sourceType: 'lesson',
          totalReviews: 0,
          correctReviews: 0,
        }
      }
    }
  }

  for (const book of BOOKS) {
    for (const quiz of book.quizzes) {
      if (!nextCards[quiz.id]) {
        nextCards[quiz.id] = {
          ...createInitialReviewCard(quiz.id, book.id, quiz.categoryId, false),
          sourceType: 'book',
          bookId: book.id,
          chapterId: quiz.chapterId,
          systemId: quiz.systemId,
          totalReviews: 0,
          correctReviews: 0,
        }
      }
    }
  }

  return nextCards
}

function appendActivityLog(
  existingLog: Record<string, DailyActivityEntry[]> | undefined,
  dateKey: string,
  entry: Omit<DailyActivityEntry, 'id' | 'timestamp'>,
): Record<string, DailyActivityEntry[]> {
  const nextLog: Record<string, DailyActivityEntry[]> = { ...(existingLog ?? {}) }
  const dayEntries = [...(nextLog[dateKey] ?? [])]
  const nowIso = new Date().toISOString()
  dayEntries.push({
    id: `${dateKey}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: nowIso,
    ...entry,
  })
  nextLog[dateKey] = dayEntries
  return nextLog
}

function buildDefaultState(): YunoPersistedState {
  return {
    version: 4,
    updatedAt: new Date(0).toISOString(),
    xp: 0,
    streakDays: 0,
    lastActivityDate: null,
    activeDates: [],
    frozenDates: [],
    streakResetDates: [],
    activityLog: {},
    knownBookIds: BOOKS.map((b) => b.id),
    streakFreezesRemaining: SEALED_STREAK_RULES.weeklyFreezesMax,
    lastFreezeRefillDate: getMostRecentWeekdayKey(SEALED_STREAK_RULES.freezeRefillWeekday),
    streakSettings: { ...DEFAULT_STREAK_SETTINGS },
    lessonProgress: {},
    bookProgress: {},
    reviewCards: createInitialCatalogCards(),
  }
}

function isWeekday(v: unknown): v is WeekdayIndex {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 6
}

function sanitizeActivityLog(raw: unknown): Record<string, DailyActivityEntry[]> {
  if (!raw || typeof raw !== 'object') return {}
  const result: Record<string, DailyActivityEntry[]> = {}
  for (const [dateKey, list] of Object.entries(raw as Record<string, unknown>)) {
    if (!Array.isArray(list)) continue
    const valid = list.filter(
      (item): item is DailyActivityEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as DailyActivityEntry).id === 'string' &&
        typeof (item as DailyActivityEntry).title === 'string' &&
        typeof (item as DailyActivityEntry).kind === 'string',
    )
    if (valid.length > 0) {
      result[dateKey] = valid
    }
  }
  return result
}

function sanitizePersistedState(raw: unknown): YunoPersistedState {
  if (!raw || typeof raw !== 'object') return buildDefaultState()
  const parsed = raw as Partial<YunoPersistedState>
  const rawCards =
    parsed.reviewCards && typeof parsed.reviewCards === 'object' ? parsed.reviewCards : {}

  const validCards: Record<string, ReviewCardState> = {}
  for (const [id, card] of Object.entries(rawCards)) {
    const resolved = resolveQuizCardById(id)
    if (resolved) {
      validCards[id] = {
        ...card,
        sourceType: card.sourceType ?? resolved.sourceType,
        bookId: card.bookId ?? resolved.card.bookId,
        chapterId: card.chapterId ?? resolved.card.chapterId,
        systemId: card.systemId ?? resolved.card.systemId,
      }
    }
  }

  const syncedCards = createInitialCatalogCards(validCards)

  const activeDates = Array.isArray(parsed.activeDates)
    ? parsed.activeDates.filter((d): d is string => typeof d === 'string')
    : parsed.lastActivityDate
      ? [parsed.lastActivityDate]
      : []

  const frozenDates = Array.isArray(parsed.frozenDates)
    ? parsed.frozenDates.filter((d): d is string => typeof d === 'string')
    : []

  const streakResetDates = Array.isArray(parsed.streakResetDates)
    ? parsed.streakResetDates.filter((d): d is string => typeof d === 'string')
    : []

  // Sealed rules unconditionally lock freezeRefillDay = Samstag (6) and weeklyFreezesMax = 2
  const streakSettings: StreakSettings = {
    weekStartDay: isWeekday(parsed.streakSettings?.weekStartDay)
      ? parsed.streakSettings.weekStartDay
      : DEFAULT_STREAK_SETTINGS.weekStartDay,
    freezeRefillDay: SEALED_STREAK_RULES.freezeRefillWeekday,
    weeklyFreezesMax: SEALED_STREAK_RULES.weeklyFreezesMax,
    dailyDoseTarget:
      typeof parsed.streakSettings?.dailyDoseTarget === 'number' &&
      parsed.streakSettings.dailyDoseTarget >= 3 &&
      parsed.streakSettings.dailyDoseTarget <= 12
        ? parsed.streakSettings.dailyDoseTarget
        : DEFAULT_STREAK_SETTINGS.dailyDoseTarget,
  }

  const reconciled = reconcileStreakWithFreezes({
    streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
    lastActivityDate: typeof parsed.lastActivityDate === 'string' ? parsed.lastActivityDate : null,
    activeDates,
    frozenDates,
    streakResetDates,
    streakFreezesRemaining:
      typeof parsed.streakFreezesRemaining === 'number'
        ? parsed.streakFreezesRemaining
        : SEALED_STREAK_RULES.weeklyFreezesMax,
    lastFreezeRefillDate:
      typeof parsed.lastFreezeRefillDate === 'string' ? parsed.lastFreezeRefillDate : null,
    streakSettings,
  })

  const bookProgress: Record<string, BookProgress> = {}
  if (parsed.bookProgress && typeof parsed.bookProgress === 'object') {
    for (const [bookId, bp] of Object.entries(parsed.bookProgress)) {
      if (bp && typeof bp === 'object' && BOOKS.some((b) => b.id === bookId)) {
        bookProgress[bookId] = {
          bookId,
          status: bp.status === 'reading' || bp.status === 'completed' ? bp.status : undefined,
          masteredNodeIds: Array.isArray(bp.masteredNodeIds)
            ? bp.masteredNodeIds.filter((x): x is string => typeof x === 'string')
            : [],
          lastOpenedAt: typeof bp.lastOpenedAt === 'string' ? bp.lastOpenedAt : undefined,
        }
      }
    }
  }

  const knownBookIds = Array.isArray(parsed.knownBookIds)
    ? parsed.knownBookIds.filter((id): id is string => typeof id === 'string')
    : BOOKS.map((b) => b.id)

  return {
    version: 4,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date(0).toISOString(),
    xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
    streakDays: reconciled.streakDays,
    lastActivityDate: reconciled.lastActivityDate,
    activeDates: reconciled.activeDates,
    frozenDates: reconciled.frozenDates,
    streakResetDates: reconciled.streakResetDates,
    activityLog: sanitizeActivityLog(parsed.activityLog),
    knownBookIds,
    streakFreezesRemaining: reconciled.streakFreezesRemaining,
    lastFreezeRefillDate: reconciled.lastFreezeRefillDate,
    streakSettings: reconciled.streakSettings,
    lessonProgress:
      parsed.lessonProgress && typeof parsed.lessonProgress === 'object' ? parsed.lessonProgress : {},
    bookProgress,
    reviewCards: syncedCards,
  }
}

function loadLocalStorageState(): YunoPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return buildDefaultState()
    return sanitizePersistedState(JSON.parse(raw))
  } catch {
    return buildDefaultState()
  }
}

export interface StreakCelebrationEvent {
  nonce: number
  previousStreakDays: number
  streakDays: number
  isNewDay: boolean
  earnedXp: number
  reason: string
}

interface YunoStoreContextValue {
  state: YunoPersistedState
  dueCards: ReviewCardState[]
  allReviewCards: ReviewCardState[]
  dailyDose: DailyDosePlan
  streakSettings: StreakSettings
  freezesRemaining: number
  isTodayCompleted: boolean
  isDesktopApp: boolean
  desktopDataPath: string | null
  cloudStatus: CloudSyncStatus
  cloudLastSyncedAt: string | null
  cloudError: string | null
  syncNow: () => Promise<void>
  celebration: StreakCelebrationEvent | null
  dismissCelebration: () => void
  triggerStreakPreview: () => void
  streakCalendarOpen: boolean
  openStreakCalendar: () => void
  closeStreakCalendar: () => void
  updateStreakSettings: (patch: Partial<StreakSettings>) => void
  updateScreenProgress: (lessonId: string, screenIndex: number) => void
  completeLessonWithQuizzes: (
    lesson: LessonDefinition,
    results: Record<string, boolean>,
  ) => { earnedXp: number; newlyAddedCards: number }
  toggleBookNodeMastered: (bookId: string, nodeId: string) => void
  setBookReadingStatus: (bookId: string, status: BookReadingStatus) => void
  enrollBookQuizzes: (book: BookDefinition) => number
  recordReviewAttempt: (cardId: string, quality: ReviewQuality) => void
  completeReviewSession: (sessionLabel: string, reviewedCount: number) => void
  exportBackupJson: () => string
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string }
  resetAllProgress: () => void
}

const YunoStoreContext = createContext<YunoStoreContextValue | null>(null)

export function YunoStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<YunoPersistedState>(loadLocalStorageState)
  const [celebration, setCelebration] = useState<StreakCelebrationEvent | null>(null)
  const [streakCalendarOpen, setStreakCalendarOpen] = useState(false)
  const [desktopDataPath, setDesktopDataPath] = useState<string | null>(null)
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>('syncing')
  const [cloudLastSyncedAt, setCloudLastSyncedAt] = useState<string | null>(null)
  const [cloudError, setCloudError] = useState<string | null>(null)

  const isDesktopApp = Boolean(typeof window !== 'undefined' && window.yunoDesktop?.isElectron)
  const hydratedRef = useRef(!isDesktopApp)
  const initialCloudDoneRef = useRef(false)
  const stateRef = useRef(state)
  stateRef.current = state
  const skipNextPushRef = useRef(false)
  const pushTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Hydrate persistent state from Electron IPC (userData/yuno-data.json)
  useEffect(() => {
    const bridge = window.yunoDesktop
    if (!bridge?.isElectron) return

    let cancelled = false
    ;(async () => {
      try {
        const [info, diskData] = await Promise.all([bridge.getAppInfo(), bridge.loadData()])
        if (cancelled) return
        setDesktopDataPath(info.dataPath)
        if (diskData && typeof diskData === 'object') {
          const sanitized = sanitizePersistedState(diskData)
          skipNextPushRef.current = true
          setState(sanitized)
        } else {
          const localInitial = loadLocalStorageState()
          await bridge.saveData(localInitial)
        }
      } catch {
        // Fallback to localStorage seamlessly
      } finally {
        hydratedRef.current = true
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  // Detect newly added books in the catalog -> credit verified 'book-added' completion once
  useEffect(() => {
    const known = new Set(state.knownBookIds ?? [])
    const newlyAddedBooks = BOOKS.filter((b) => !known.has(b.id))
    if (newlyAddedBooks.length === 0) return

    const todayKey = getLocalDateKey()
    let celebratedInfo: { prev: number; next: number; isNewDay: boolean; titles: string } | null = null

    setState((prev) => {
      const prevKnown = new Set(prev.knownBookIds ?? [])
      const fresh = BOOKS.filter((b) => !prevKnown.has(b.id))
      if (fresh.length === 0) return prev

      const streakUpdate = applyVerifiedCompletion(
        {
          streakDays: prev.streakDays,
          lastActivityDate: prev.lastActivityDate,
          activeDates: prev.activeDates ?? [],
          frozenDates: prev.frozenDates ?? [],
          streakResetDates: prev.streakResetDates ?? [],
          streakFreezesRemaining:
            prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
          lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
          streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
        },
        'book-added',
      )

      let nextLog = prev.activityLog
      for (const b of fresh) {
        nextLog = appendActivityLog(nextLog, todayKey, {
          kind: 'book-added',
          title: `Buch hinzugefügt: ${b.title}`,
          detail: b.author,
          xp: 40,
        })
      }

      celebratedInfo = {
        prev: streakUpdate.previousStreakDays,
        next: streakUpdate.streakDays,
        isNewDay: streakUpdate.increased,
        titles: fresh.map((b) => `„${b.title}“`).join(', '),
      }

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: prev.xp + fresh.length * 40,
        streakDays: streakUpdate.streakDays,
        lastActivityDate: streakUpdate.lastActivityDate,
        activeDates: streakUpdate.activeDates,
        frozenDates: streakUpdate.frozenDates,
        streakResetDates: streakUpdate.streakResetDates,
        activityLog: nextLog,
        knownBookIds: Array.from(new Set([...(prev.knownBookIds ?? []), ...fresh.map((b) => b.id)])),
        streakFreezesRemaining: streakUpdate.streakFreezesRemaining,
        lastFreezeRefillDate: streakUpdate.lastFreezeRefillDate,
      }
    })

    if (celebratedInfo && (celebratedInfo as { isNewDay: boolean }).isNewDay) {
      const info = celebratedInfo as { prev: number; next: number; isNewDay: boolean; titles: string }
      setCelebration({
        nonce: Date.now(),
        previousStreakDays: info.prev,
        streakDays: info.next,
        isNewDay: true,
        earnedXp: newlyAddedBooks.length * 40,
        reason: `Neues Buch hinzugefügt: ${info.titles}`,
      })
    }
  }, [state.knownBookIds])

  // Automatic Pull -> Merge -> Push cycle against Vercel /api/sync
  const runCloudSync = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setCloudStatus('offline')
      return
    }
    setCloudStatus('syncing')
    setCloudError(null)

    const pulled = await pullVercelCloudState()
    if (!pulled.ok) {
      setCloudStatus(pulled.error === 'Offline' ? 'offline' : 'error')
      setCloudError(pulled.error ?? 'Synchronisation fehlgeschlagen.')
      initialCloudDoneRef.current = true
      return
    }

    let nextState = stateRef.current
    if (pulled.remoteState) {
      const sanitizedRemote = sanitizePersistedState(pulled.remoteState)
      nextState = mergeYunoStates(stateRef.current, sanitizedRemote)
      skipNextPushRef.current = true
      setState(nextState)
    }

    const pushed = await pushVercelCloudState(nextState)
    initialCloudDoneRef.current = true
    if (pushed.ok) {
      setCloudLastSyncedAt(pushed.syncedAt ?? new Date().toISOString())
      setCloudStatus('synced')
      setCloudError(null)
    } else {
      setCloudStatus(pushed.error === 'Offline' ? 'offline' : 'error')
      setCloudError(pushed.error ?? 'Upload fehlgeschlagen.')
    }
  }, [])

  // Auto-reconcile streak across midnight or when waking/returning to the app
  const reconcileStreakNow = useCallback(() => {
    setState((prev) => {
      const reconciled = reconcileStreakWithFreezes({
        streakDays: prev.streakDays,
        lastActivityDate: prev.lastActivityDate,
        activeDates: prev.activeDates ?? [],
        frozenDates: prev.frozenDates ?? [],
        streakResetDates: prev.streakResetDates ?? [],
        streakFreezesRemaining:
          prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
        lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
        streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
      })

      const unchanged =
        reconciled.streakDays === prev.streakDays &&
        reconciled.streakFreezesRemaining === prev.streakFreezesRemaining &&
        reconciled.lastFreezeRefillDate === prev.lastFreezeRefillDate &&
        reconciled.frozenDates.length === (prev.frozenDates ?? []).length &&
        (reconciled.streakResetDates?.length ?? 0) === (prev.streakResetDates ?? []).length

      if (unchanged) return prev

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        streakDays: reconciled.streakDays,
        frozenDates: reconciled.frozenDates,
        streakResetDates: reconciled.streakResetDates,
        streakFreezesRemaining: reconciled.streakFreezesRemaining,
        lastFreezeRefillDate: reconciled.lastFreezeRefillDate,
        streakSettings: reconciled.streakSettings,
      }
    })
  }, [])

  // Auto-sync on launch, when returning to tab/app on iPhone/iPad/Mac, and when coming back online
  useEffect(() => {
    const timer = setTimeout(() => {
      reconcileStreakNow()
      void runCloudSync()
    }, 350)

    const midnightTicker = setInterval(() => {
      reconcileStreakNow()
    }, 60_000)

    const handleResume = () => {
      if (document.visibilityState === 'visible') {
        reconcileStreakNow()
        void runCloudSync()
      }
    }
    const handleFocus = () => {
      reconcileStreakNow()
    }
    const handleOnline = () => {
      reconcileStreakNow()
      void runCloudSync()
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('focus', handleFocus)
    document.addEventListener('visibilitychange', handleResume)

    return () => {
      clearTimeout(timer)
      clearInterval(midnightTicker)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('focus', handleFocus)
      document.removeEventListener('visibilitychange', handleResume)
    }
  }, [reconcileStreakNow, runCloudSync])

  // Persist to localStorage, Electron IPC, and automatic debounced Vercel Cloud Sync push
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore quota errors
    }

    if (hydratedRef.current && window.yunoDesktop?.isElectron) {
      void window.yunoDesktop.saveData(state)
    }

    if (!initialCloudDoneRef.current) return
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false
      return
    }

    if (pushTimerRef.current) clearTimeout(pushTimerRef.current)
    pushTimerRef.current = setTimeout(() => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setCloudStatus('offline')
        return
      }
      setCloudStatus('syncing')
      void pushVercelCloudState(stateRef.current).then((res) => {
        if (res.ok) {
          setCloudLastSyncedAt(res.syncedAt ?? new Date().toISOString())
          setCloudStatus('synced')
          setCloudError(null)
        } else {
          setCloudStatus(res.error === 'Offline' ? 'offline' : 'error')
          setCloudError(res.error ?? 'Sync fehlgeschlagen.')
        }
      })
    }, 1200)

    return () => {
      if (pushTimerRef.current) clearTimeout(pushTimerRef.current)
    }
  }, [state])

  const syncNow = useCallback(async () => {
    await runCloudSync()
  }, [runCloudSync])

  const streakSettings = state.streakSettings ?? DEFAULT_STREAK_SETTINGS
  const freezesRemaining =
    typeof state.streakFreezesRemaining === 'number'
      ? state.streakFreezesRemaining
      : SEALED_STREAK_RULES.weeklyFreezesMax

  const todayKey = getLocalDateKey()
  const isTodayCompleted = (state.activeDates ?? []).includes(todayKey)

  const dismissCelebration = useCallback(() => setCelebration(null), [])
  const openStreakCalendar = useCallback(() => setStreakCalendarOpen(true), [])
  const closeStreakCalendar = useCallback(() => setStreakCalendarOpen(false), [])

  const triggerStreakPreview = useCallback(() => {
    setStreakCalendarOpen(true)
  }, [])

  const updateStreakSettings = useCallback((patch: Partial<StreakSettings>) => {
    setState((prev) => {
      // Sealed rules: freezeRefillDay (Samstag = 6) and weeklyFreezesMax (2) cannot be altered
      const nextSettings: StreakSettings = {
        ...(prev.streakSettings ?? DEFAULT_STREAK_SETTINGS),
        weekStartDay: patch.weekStartDay ?? prev.streakSettings?.weekStartDay ?? DEFAULT_STREAK_SETTINGS.weekStartDay,
        dailyDoseTarget:
          patch.dailyDoseTarget ??
          prev.streakSettings?.dailyDoseTarget ??
          DEFAULT_STREAK_SETTINGS.dailyDoseTarget,
        freezeRefillDay: SEALED_STREAK_RULES.freezeRefillWeekday,
        weeklyFreezesMax: SEALED_STREAK_RULES.weeklyFreezesMax,
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        streakSettings: nextSettings,
      }
    })
  }, [])

  /**
   * SEALED RULE: Viewing/opening screens tracks reading position & small XP,
   * NEVER credits a streak day. Only real completions credit a streak day!
   */
  const updateScreenProgress = useCallback((lessonId: string, screenIndex: number) => {
    setState((prev) => {
      const existing = prev.lessonProgress[lessonId]
      const nextScreen = Math.max(existing?.currentScreenIndex ?? 0, screenIndex)
      const progressed = !existing || existing.currentScreenIndex !== nextScreen
      if (!progressed) return prev

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: prev.xp + 5,
        lessonProgress: {
          ...prev.lessonProgress,
          [lessonId]: {
            lessonId,
            currentScreenIndex: nextScreen,
            completed: existing?.completed ?? false,
            completedAt: existing?.completedAt,
            bestQuizScore: existing?.bestQuizScore,
          },
        },
      }
    })
  }, [])

  const completeLessonWithQuizzes = useCallback(
    (lesson: LessonDefinition, results: Record<string, boolean>) => {
      const testedQuizzes = lesson.quizzes.filter((q) =>
        Object.prototype.hasOwnProperty.call(results, q.id),
      )
      const activeQuizzes = testedQuizzes.length > 0 ? testedQuizzes : lesson.quizzes.slice(0, 5)
      const total = activeQuizzes.length
      const correctCount = activeQuizzes.filter((q) => results[q.id]).length
      const ratio = total > 0 ? correctCount / total : 1
      let earnedXp = Math.round(lesson.xpReward * (0.5 + 0.5 * ratio))
      let newlyAddedCards = 0
      let prevStreak = 0
      let nextStreak = 1
      let didIncreaseDay = false

      setState((prev) => {
        const alreadyCompleted = Boolean(prev.lessonProgress[lesson.id]?.completed)
        if (alreadyCompleted) {
          earnedXp = Math.round(earnedXp * 0.45)
        }
        const streakUpdate = applyVerifiedCompletion(
          {
            streakDays: prev.streakDays,
            lastActivityDate: prev.lastActivityDate,
            activeDates: prev.activeDates ?? [],
            frozenDates: prev.frozenDates ?? [],
            streakResetDates: prev.streakResetDates ?? [],
            streakFreezesRemaining:
              prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
            lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
            streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
          },
          'lesson-completed',
        )
        prevStreak = streakUpdate.previousStreakDays
        nextStreak = streakUpdate.streakDays
        didIncreaseDay = streakUpdate.increased

        const updatedReviewCards = { ...prev.reviewCards }
        for (const quiz of activeQuizzes) {
          const wasCorrect = Boolean(results[quiz.id])
          const existingCard = updatedReviewCards[quiz.id]
          if (!existingCard || existingCard.totalReviews === 0) {
            newlyAddedCards += 1
            updatedReviewCards[quiz.id] = {
              ...createInitialReviewCard(quiz.id, lesson.id, lesson.categoryId, wasCorrect),
              sourceType: 'lesson',
            }
          } else {
            updatedReviewCards[quiz.id] = calculateNextReview(existingCard, wasCorrect ? 4 : 1)
          }
        }

        const prevBest = prev.lessonProgress[lesson.id]?.bestQuizScore ?? 0
        const dateKey = getLocalDateKey()
        const nextLog = appendActivityLog(prev.activityLog, dateKey, {
          kind: 'lesson-completed',
          title: `Lektion abgeschlossen: ${lesson.title}`,
          detail: `${correctCount}/${total} Fragen richtig (${Math.round(ratio * 100)} %)`,
          xp: earnedXp,
        })

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          xp: prev.xp + earnedXp,
          streakDays: streakUpdate.streakDays,
          lastActivityDate: streakUpdate.lastActivityDate,
          activeDates: streakUpdate.activeDates,
          frozenDates: streakUpdate.frozenDates,
          streakResetDates: streakUpdate.streakResetDates,
          activityLog: nextLog,
          streakFreezesRemaining: streakUpdate.streakFreezesRemaining,
          lastFreezeRefillDate: streakUpdate.lastFreezeRefillDate,
          lessonProgress: {
            ...prev.lessonProgress,
            [lesson.id]: {
              lessonId: lesson.id,
              currentScreenIndex: lesson.screens.length - 1,
              completed: true,
              completedAt: new Date().toISOString(),
              bestQuizScore: Math.max(prevBest, Math.round(ratio * 100)),
            },
          },
          reviewCards: updatedReviewCards,
        }
      })

      setCelebration({
        nonce: Date.now(),
        previousStreakDays: prevStreak,
        streakDays: nextStreak,
        isNewDay: didIncreaseDay,
        earnedXp,
        reason: `Lektion „${lesson.title}“ vollständig abgeschlossen`,
      })

      return { earnedXp, newlyAddedCards }
    },
    [],
  )

  const toggleBookNodeMastered = useCallback((bookId: string, nodeId: string) => {
    let didCelebrate = false
    let prevStreak = 0
    let nextStreak = 1
    let nodeLabel = 'Buch-Baustein'

    const book = getBookById(bookId)
    if (book) {
      const ch = book.chapters.find((c) => c.id === nodeId)
      const sys = book.systems.find((s) => s.id === nodeId)
      if (ch) nodeLabel = `${book.title} · ${ch.title}`
      else if (sys) nodeLabel = `${book.title} · ${sys.title}`
    }

    setState((prev) => {
      const current = prev.bookProgress?.[bookId] ?? {
        bookId,
        masteredNodeIds: [],
      }
      const exists = current.masteredNodeIds.includes(nodeId)
      const nextNodes = exists
        ? current.masteredNodeIds.filter((id) => id !== nodeId)
        : [...current.masteredNodeIds, nodeId]

      const streakUpdate = !exists
        ? applyVerifiedCompletion(
            {
              streakDays: prev.streakDays,
              lastActivityDate: prev.lastActivityDate,
              activeDates: prev.activeDates ?? [],
              frozenDates: prev.frozenDates ?? [],
              streakResetDates: prev.streakResetDates ?? [],
              streakFreezesRemaining:
                prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
              lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
              streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
            },
            'book-node-completed',
          )
        : null

      if (streakUpdate?.increased) {
        didCelebrate = true
        prevStreak = streakUpdate.previousStreakDays
        nextStreak = streakUpdate.streakDays
      }

      const dateKey = getLocalDateKey()
      const nextLog = !exists
        ? appendActivityLog(prev.activityLog, dateKey, {
            kind: 'book-node-completed',
            title: `Buch-Baustein durchgegangen`,
            detail: nodeLabel,
            xp: 25,
          })
        : prev.activityLog

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: !exists ? prev.xp + 25 : prev.xp,
        streakDays: streakUpdate ? streakUpdate.streakDays : prev.streakDays,
        lastActivityDate: streakUpdate ? streakUpdate.lastActivityDate : prev.lastActivityDate,
        activeDates: streakUpdate ? streakUpdate.activeDates : prev.activeDates,
        frozenDates: streakUpdate ? streakUpdate.frozenDates : prev.frozenDates,
        streakResetDates: streakUpdate ? streakUpdate.streakResetDates : prev.streakResetDates,
        activityLog: nextLog,
        streakFreezesRemaining: streakUpdate
          ? streakUpdate.streakFreezesRemaining
          : prev.streakFreezesRemaining,
        lastFreezeRefillDate: streakUpdate
          ? streakUpdate.lastFreezeRefillDate
          : prev.lastFreezeRefillDate,
        bookProgress: {
          ...(prev.bookProgress ?? {}),
          [bookId]: {
            ...current,
            masteredNodeIds: nextNodes,
            lastOpenedAt: new Date().toISOString(),
          },
        },
      }
    })

    if (didCelebrate) {
      setCelebration({
        nonce: Date.now(),
        previousStreakDays: prevStreak,
        streakDays: nextStreak,
        isNewDay: true,
        earnedXp: 25,
        reason: `${nodeLabel} verinnerlicht`,
      })
    }
  }, [])

  const setBookReadingStatus = useCallback((bookId: string, status: BookReadingStatus) => {
    let didCelebrate = false
    let prevStreak = 0
    let nextStreak = 1
    const book = getBookById(bookId)

    setState((prev) => {
      const current = prev.bookProgress?.[bookId] ?? {
        bookId,
        masteredNodeIds: [],
      }

      const becameCompleted = status === 'completed' && current.status !== 'completed'
      const streakUpdate = becameCompleted
        ? applyVerifiedCompletion(
            {
              streakDays: prev.streakDays,
              lastActivityDate: prev.lastActivityDate,
              activeDates: prev.activeDates ?? [],
              frozenDates: prev.frozenDates ?? [],
              streakResetDates: prev.streakResetDates ?? [],
              streakFreezesRemaining:
                prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
              lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
              streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
            },
            'book-status-completed',
          )
        : null

      if (streakUpdate?.increased) {
        didCelebrate = true
        prevStreak = streakUpdate.previousStreakDays
        nextStreak = streakUpdate.streakDays
      }

      const dateKey = getLocalDateKey()
      const nextLog = becameCompleted
        ? appendActivityLog(prev.activityLog, dateKey, {
            kind: 'book-status-completed',
            title: `Buch abgeschlossen: ${book?.title ?? bookId}`,
            detail: book?.author,
            xp: 60,
          })
        : prev.activityLog

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: becameCompleted ? prev.xp + 60 : prev.xp,
        streakDays: streakUpdate ? streakUpdate.streakDays : prev.streakDays,
        lastActivityDate: streakUpdate ? streakUpdate.lastActivityDate : prev.lastActivityDate,
        activeDates: streakUpdate ? streakUpdate.activeDates : prev.activeDates,
        frozenDates: streakUpdate ? streakUpdate.frozenDates : prev.frozenDates,
        streakResetDates: streakUpdate ? streakUpdate.streakResetDates : prev.streakResetDates,
        activityLog: nextLog,
        streakFreezesRemaining: streakUpdate
          ? streakUpdate.streakFreezesRemaining
          : prev.streakFreezesRemaining,
        lastFreezeRefillDate: streakUpdate
          ? streakUpdate.lastFreezeRefillDate
          : prev.lastFreezeRefillDate,
        bookProgress: {
          ...(prev.bookProgress ?? {}),
          [bookId]: {
            ...current,
            status,
            lastOpenedAt: new Date().toISOString(),
          },
        },
      }
    })

    if (didCelebrate) {
      setCelebration({
        nonce: Date.now(),
        previousStreakDays: prevStreak,
        streakDays: nextStreak,
        isNewDay: true,
        earnedXp: 60,
        reason: `Buch „${book?.title ?? bookId}“ vollständig gelesen`,
      })
    }
  }, [])

  const enrollBookQuizzes = useCallback((book: BookDefinition) => {
    let added = 0
    setState((prev) => {
      const nextCards = { ...prev.reviewCards }
      for (const quiz of book.quizzes) {
        if (!nextCards[quiz.id]) {
          added += 1
          nextCards[quiz.id] = {
            ...createInitialReviewCard(quiz.id, book.id, quiz.categoryId, false),
            sourceType: 'book',
            bookId: book.id,
            chapterId: quiz.chapterId,
            systemId: quiz.systemId,
            totalReviews: 0,
            correctReviews: 0,
          }
        }
      }
      if (added === 0) return prev
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        reviewCards: nextCards,
      }
    })
    return added
  }, [])

  /**
   * Records SM-2 progress for a single rated card inside a review session.
   * SEALED RULE: Streak credit happens only when the review session finishes
   * (`completeReviewSession`), NOT when merely starting a session!
   */
  const recordReviewAttempt = useCallback((cardId: string, quality: ReviewQuality) => {
    setState((prev) => {
      let existing = prev.reviewCards[cardId]
      if (!existing) {
        const resolved = resolveQuizCardById(cardId)
        if (!resolved) return prev
        existing = {
          ...createInitialReviewCard(
            cardId,
            resolved.card.lessonId,
            resolved.card.categoryId,
            false,
          ),
          sourceType: resolved.sourceType,
          bookId: resolved.card.bookId,
          chapterId: resolved.card.chapterId,
          systemId: resolved.card.systemId,
          totalReviews: 0,
          correctReviews: 0,
        }
      }
      const xpBonus = quality >= 4 ? 20 : quality === 3 ? 12 : 5
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: prev.xp + xpBonus,
        reviewCards: {
          ...prev.reviewCards,
          [cardId]: calculateNextReview(existing, quality),
        },
      }
    })
  }, [])

  const completeReviewSession = useCallback((sessionLabel: string, reviewedCount: number) => {
    if (reviewedCount <= 0) return
    let prevStreak = 0
    let nextStreak = 1
    let didIncreaseDay = false

    setState((prev) => {
      const streakUpdate = applyVerifiedCompletion(
        {
          streakDays: prev.streakDays,
          lastActivityDate: prev.lastActivityDate,
          activeDates: prev.activeDates ?? [],
          frozenDates: prev.frozenDates ?? [],
          streakResetDates: prev.streakResetDates ?? [],
          streakFreezesRemaining:
            prev.streakFreezesRemaining ?? SEALED_STREAK_RULES.weeklyFreezesMax,
          lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
          streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
        },
        'review-completed',
      )
      prevStreak = streakUpdate.previousStreakDays
      nextStreak = streakUpdate.streakDays
      didIncreaseDay = streakUpdate.increased

      const dateKey = getLocalDateKey()
      const kind: DailyActivityKind = 'review-completed'
      const nextLog = appendActivityLog(prev.activityLog, dateKey, {
        kind,
        title: `Wiederholung beendet: ${sessionLabel}`,
        detail: `${reviewedCount} ${reviewedCount === 1 ? 'Karte' : 'Karten'} abgeschlossen`,
        xp: reviewedCount * 15,
      })

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        streakDays: streakUpdate.streakDays,
        lastActivityDate: streakUpdate.lastActivityDate,
        activeDates: streakUpdate.activeDates,
        frozenDates: streakUpdate.frozenDates,
        streakResetDates: streakUpdate.streakResetDates,
        activityLog: nextLog,
        streakFreezesRemaining: streakUpdate.streakFreezesRemaining,
        lastFreezeRefillDate: streakUpdate.lastFreezeRefillDate,
      }
    })

    setCelebration({
      nonce: Date.now(),
      previousStreakDays: prevStreak,
      streakDays: nextStreak,
      isNewDay: didIncreaseDay,
      earnedXp: reviewedCount * 15,
      reason: `Wiederholung „${sessionLabel}“ (${reviewedCount} Karten) abgeschlossen`,
    })
  }, [])

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(state, null, 2)
  }, [state])

  const importBackupJson = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<YunoPersistedState>
      if (typeof parsed !== 'object' || parsed === null) {
        return { ok: false, error: 'Ungültiges JSON-Format.' }
      }
      if (typeof parsed.xp !== 'number' || typeof parsed.reviewCards !== 'object') {
        return { ok: false, error: 'Backup-Datei enthält keine gültigen Yuno-Daten.' }
      }
      setState({ ...sanitizePersistedState(parsed), updatedAt: new Date().toISOString() })
      return { ok: true }
    } catch {
      return { ok: false, error: 'JSON konnte nicht gelesen werden.' }
    }
  }, [])

  const resetAllProgress = useCallback(() => {
    setState({ ...buildDefaultState(), updatedAt: new Date().toISOString() })
  }, [])

  const allReviewCards = useMemo(
    () =>
      Object.values(state.reviewCards)
        .filter((c) => Boolean(resolveQuizCardById(c.cardId)))
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()),
    [state.reviewCards],
  )

  const dueCards = useMemo(() => allReviewCards.filter((card) => isCardDue(card)), [allReviewCards])

  const dailyDose = useMemo(
    () => buildDailyDosePlan(allReviewCards, streakSettings.dailyDoseTarget ?? 5),
    [allReviewCards, streakSettings.dailyDoseTarget],
  )

  const value = useMemo<YunoStoreContextValue>(
    () => ({
      state,
      dueCards,
      allReviewCards,
      dailyDose,
      streakSettings,
      freezesRemaining,
      isTodayCompleted,
      isDesktopApp,
      desktopDataPath,
      cloudStatus,
      cloudLastSyncedAt,
      cloudError,
      syncNow,
      celebration,
      dismissCelebration,
      triggerStreakPreview,
      streakCalendarOpen,
      openStreakCalendar,
      closeStreakCalendar,
      updateStreakSettings,
      updateScreenProgress,
      completeLessonWithQuizzes,
      toggleBookNodeMastered,
      setBookReadingStatus,
      enrollBookQuizzes,
      recordReviewAttempt,
      completeReviewSession,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    }),
    [
      state,
      dueCards,
      allReviewCards,
      dailyDose,
      streakSettings,
      freezesRemaining,
      isTodayCompleted,
      isDesktopApp,
      desktopDataPath,
      cloudStatus,
      cloudLastSyncedAt,
      cloudError,
      syncNow,
      celebration,
      dismissCelebration,
      triggerStreakPreview,
      streakCalendarOpen,
      openStreakCalendar,
      closeStreakCalendar,
      updateStreakSettings,
      updateScreenProgress,
      completeLessonWithQuizzes,
      toggleBookNodeMastered,
      setBookReadingStatus,
      enrollBookQuizzes,
      recordReviewAttempt,
      completeReviewSession,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    ],
  )

  return <YunoStoreContext.Provider value={value}>{children}</YunoStoreContext.Provider>
}

export function useYunoStore(): YunoStoreContextValue {
  const ctx = useContext(YunoStoreContext)
  if (!ctx) throw new Error('useYunoStore must be used inside YunoStoreProvider')
  return ctx
}
