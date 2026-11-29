import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BOOKS } from '../books/registry'
import { LESSONS } from '../lessons/registry'
import {
  connectWithGitHubToken,
  consumePairingHashFromUrl,
  loadCloudSyncConfig,
  mergeYunoStates,
  pullRemoteState,
  pushRemoteState,
  saveCloudSyncConfig,
} from '../lib/cloudSync'
import type { CloudSyncConfig, CloudSyncStatus } from '../lib/cloudSync'
import { resolveQuizCardById } from '../lib/quizLookup'
import { calculateNextReview, createInitialReviewCard, isCardDue } from '../lib/sm2'
import type { ReviewQuality } from '../lib/sm2'
import {
  DEFAULT_STREAK_SETTINGS,
  applyUnifiedActivity,
  getLocalDateKey,
  getMostRecentWeekdayKey,
  reconcileStreakWithFreezes,
} from '../lib/streak'
import type {
  BookDefinition,
  BookProgress,
  BookReadingStatus,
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

function buildDefaultState(): YunoPersistedState {
  return {
    version: 3,
    updatedAt: new Date(0).toISOString(),
    xp: 0,
    streakDays: 0,
    lastActivityDate: null,
    activeDates: [],
    frozenDates: [],
    streakFreezesRemaining: DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
    lastFreezeRefillDate: getMostRecentWeekdayKey(DEFAULT_STREAK_SETTINGS.freezeRefillDay),
    streakSettings: { ...DEFAULT_STREAK_SETTINGS },
    lessonProgress: {},
    bookProgress: {},
    reviewCards: createInitialCatalogCards(),
  }
}

function isWeekday(v: unknown): v is WeekdayIndex {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 6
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

  const streakSettings: StreakSettings = {
    weekStartDay: isWeekday(parsed.streakSettings?.weekStartDay)
      ? parsed.streakSettings.weekStartDay
      : DEFAULT_STREAK_SETTINGS.weekStartDay,
    freezeRefillDay: isWeekday(parsed.streakSettings?.freezeRefillDay)
      ? parsed.streakSettings.freezeRefillDay
      : DEFAULT_STREAK_SETTINGS.freezeRefillDay,
    weeklyFreezesMax:
      typeof parsed.streakSettings?.weeklyFreezesMax === 'number' &&
      parsed.streakSettings.weeklyFreezesMax >= 0 &&
      parsed.streakSettings.weeklyFreezesMax <= 7
        ? parsed.streakSettings.weeklyFreezesMax
        : DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
  }

  const reconciled = reconcileStreakWithFreezes({
    streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
    lastActivityDate: typeof parsed.lastActivityDate === 'string' ? parsed.lastActivityDate : null,
    activeDates,
    frozenDates,
    streakFreezesRemaining:
      typeof parsed.streakFreezesRemaining === 'number'
        ? parsed.streakFreezesRemaining
        : streakSettings.weeklyFreezesMax,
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

  return {
    version: 3,
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date(0).toISOString(),
    xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
    streakDays: reconciled.streakDays,
    lastActivityDate: reconciled.lastActivityDate,
    activeDates: reconciled.activeDates,
    frozenDates: reconciled.frozenDates,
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
  streakDays: number
  earnedXp: number
  reason: string
}

interface YunoStoreContextValue {
  state: YunoPersistedState
  dueCards: ReviewCardState[]
  allReviewCards: ReviewCardState[]
  streakSettings: StreakSettings
  freezesRemaining: number
  isDesktopApp: boolean
  desktopDataPath: string | null
  cloudConfig: CloudSyncConfig | null
  cloudStatus: CloudSyncStatus
  cloudError: string | null
  connectCloudSync: (token: string) => Promise<{ ok: boolean; error?: string }>
  syncNow: () => Promise<void>
  disconnectCloudSync: () => void
  celebration: StreakCelebrationEvent | null
  dismissCelebration: () => void
  triggerStreakPreview: () => void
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
  exportBackupJson: () => string
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string }
  resetAllProgress: () => void
}

const YunoStoreContext = createContext<YunoStoreContextValue | null>(null)

export function YunoStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<YunoPersistedState>(loadLocalStorageState)
  const [celebration, setCelebration] = useState<StreakCelebrationEvent | null>(null)
  const [desktopDataPath, setDesktopDataPath] = useState<string | null>(null)
  const [cloudConfig, setCloudConfig] = useState<CloudSyncConfig | null>(() => {
    const fromHash = consumePairingHashFromUrl()
    return fromHash ?? loadCloudSyncConfig()
  })
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>(() =>
    cloudConfig ? 'syncing' : 'disconnected',
  )
  const [cloudError, setCloudError] = useState<string | null>(null)

  const isDesktopApp = Boolean(typeof window !== 'undefined' && window.yunoDesktop?.isElectron)
  const hydratedRef = useRef(!isDesktopApp)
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

  // Perform a full Pull -> Merge -> Push cycle against the user's private GitHub Gist
  const runCloudSync = useCallback(
    async (cfg: CloudSyncConfig) => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setCloudStatus('offline')
        return
      }
      setCloudStatus('syncing')
      setCloudError(null)

      const pulled = await pullRemoteState(cfg)
      if (!pulled.ok) {
        setCloudStatus(pulled.error === 'Offline' ? 'offline' : 'error')
        setCloudError(pulled.error ?? 'Synchronisation fehlgeschlagen.')
        return
      }

      let nextState = stateRef.current
      if (pulled.remoteState) {
        const sanitizedRemote = sanitizePersistedState(pulled.remoteState)
        nextState = mergeYunoStates(stateRef.current, sanitizedRemote)
        skipNextPushRef.current = true
        setState(nextState)
      }

      const pushed = await pushRemoteState(cfg, nextState)
      if (pushed.ok) {
        const updatedCfg: CloudSyncConfig = { ...cfg, lastSyncedAt: new Date().toISOString() }
        setCloudConfig(updatedCfg)
        setCloudStatus('synced')
      } else {
        setCloudStatus(pushed.error === 'Offline' ? 'offline' : 'error')
        setCloudError(pushed.error ?? 'Upload fehlgeschlagen.')
      }
    },
    [],
  )

  // Initial pull & automatic sync when returning to the app on iPhone/iPad/Mac or coming online
  useEffect(() => {
    if (!cloudConfig) {
      setCloudStatus('disconnected')
      return
    }

    const timer = setTimeout(() => {
      void runCloudSync(cloudConfig)
    }, 350)

    const handleResume = () => {
      if (document.visibilityState === 'visible') {
        void runCloudSync(cloudConfig)
      }
    }
    const handleOnline = () => {
      void runCloudSync(cloudConfig)
    }

    window.addEventListener('online', handleOnline)
    document.addEventListener('visibilitychange', handleResume)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('online', handleOnline)
      document.removeEventListener('visibilitychange', handleResume)
    }
  }, [cloudConfig?.gistId, cloudConfig?.token, runCloudSync])

  // Persist to localStorage, Electron IPC, and debounced Cloud Sync push
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore quota errors
    }

    if (hydratedRef.current && window.yunoDesktop?.isElectron) {
      void window.yunoDesktop.saveData(state)
    }

    if (!cloudConfig) return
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
      void pushRemoteState(cloudConfig, stateRef.current).then((res) => {
        if (res.ok) {
          setCloudConfig((prev) =>
            prev ? { ...prev, lastSyncedAt: new Date().toISOString() } : prev,
          )
          setCloudStatus('synced')
          setCloudError(null)
        } else {
          setCloudStatus(res.error === 'Offline' ? 'offline' : 'error')
          setCloudError(res.error ?? 'Sync fehlgeschlagen.')
        }
      })
    }, 1400)

    return () => {
      if (pushTimerRef.current) clearTimeout(pushTimerRef.current)
    }
  }, [state, cloudConfig?.gistId, cloudConfig?.token])

  const connectCloudSync = useCallback(async (token: string) => {
    setCloudStatus('syncing')
    setCloudError(null)
    const result = await connectWithGitHubToken(token, stateRef.current)
    if (!result.ok || !result.config) {
      setCloudStatus('error')
      setCloudError(result.error ?? 'Verbindung fehlgeschlagen.')
      return { ok: false, error: result.error }
    }

    if (result.remoteState) {
      const merged = mergeYunoStates(
        stateRef.current,
        sanitizePersistedState(result.remoteState),
      )
      skipNextPushRef.current = true
      setState(merged)
      await pushRemoteState(result.config, merged)
    }

    setCloudConfig(result.config)
    setCloudStatus('synced')
    setCloudError(null)
    return { ok: true }
  }, [])

  const syncNow = useCallback(async () => {
    if (!cloudConfig) return
    await runCloudSync(cloudConfig)
  }, [cloudConfig, runCloudSync])

  const disconnectCloudSync = useCallback(() => {
    saveCloudSyncConfig(null)
    setCloudConfig(null)
    setCloudStatus('disconnected')
    setCloudError(null)
  }, [])

  const streakSettings = state.streakSettings ?? DEFAULT_STREAK_SETTINGS
  const freezesRemaining =
    typeof state.streakFreezesRemaining === 'number'
      ? state.streakFreezesRemaining
      : streakSettings.weeklyFreezesMax

  const dismissCelebration = useCallback(() => setCelebration(null), [])

  const triggerStreakPreview = useCallback(() => {
    setCelebration({
      nonce: Date.now(),
      streakDays: Math.max(1, state.streakDays),
      earnedXp: state.xp,
      reason:
        state.streakDays > 0
          ? 'Deine gemeinsame Lernserie für Lektionen & Bibliothek — bleib dran!'
          : 'Lerne eine Lektion oder ein Buch-Kapitel für deinen ersten Streak-Tag!',
    })
  }, [state.streakDays, state.xp])

  const updateStreakSettings = useCallback((patch: Partial<StreakSettings>) => {
    setState((prev) => {
      const nextSettings: StreakSettings = {
        ...(prev.streakSettings ?? DEFAULT_STREAK_SETTINGS),
        ...patch,
      }
      const nextFreezes = Math.min(
        nextSettings.weeklyFreezesMax,
        prev.streakFreezesRemaining ?? nextSettings.weeklyFreezesMax,
      )
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        streakSettings: nextSettings,
        streakFreezesRemaining: nextFreezes,
      }
    })
  }, [])

  const updateScreenProgress = useCallback((lessonId: string, screenIndex: number) => {
    setState((prev) => {
      const existing = prev.lessonProgress[lessonId]
      const nextScreen = Math.max(existing?.currentScreenIndex ?? 0, screenIndex)
      const streakNext = applyUnifiedActivity({
        streakDays: prev.streakDays,
        lastActivityDate: prev.lastActivityDate,
        activeDates: prev.activeDates ?? [],
        frozenDates: prev.frozenDates ?? [],
        streakFreezesRemaining:
          prev.streakFreezesRemaining ?? DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
        lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
        streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
      })

      const progressed = !existing || existing.currentScreenIndex !== nextScreen
      if (!progressed && !streakNext.increased) return prev

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: progressed ? prev.xp + 5 : prev.xp,
        streakDays: streakNext.streakDays,
        lastActivityDate: streakNext.lastActivityDate,
        activeDates: streakNext.activeDates,
        frozenDates: streakNext.frozenDates,
        streakFreezesRemaining: streakNext.streakFreezesRemaining,
        lastFreezeRefillDate: streakNext.lastFreezeRefillDate,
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
      const total = lesson.quizzes.length
      const correctCount = lesson.quizzes.filter((q) => results[q.id]).length
      const ratio = total > 0 ? correctCount / total : 1
      let earnedXp = Math.round(lesson.xpReward * (0.5 + 0.5 * ratio))
      let newlyAddedCards = 0
      let celebratedStreak = 1

      setState((prev) => {
        const alreadyCompleted = Boolean(prev.lessonProgress[lesson.id]?.completed)
        if (alreadyCompleted) {
          earnedXp = Math.round(earnedXp * 0.35)
        }
        const streakUpdate = applyUnifiedActivity({
          streakDays: prev.streakDays,
          lastActivityDate: prev.lastActivityDate,
          activeDates: prev.activeDates ?? [],
          frozenDates: prev.frozenDates ?? [],
          streakFreezesRemaining:
            prev.streakFreezesRemaining ?? DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
          lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
          streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
        })
        celebratedStreak = streakUpdate.streakDays
        const updatedReviewCards = { ...prev.reviewCards }

        for (const quiz of lesson.quizzes) {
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

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          xp: prev.xp + earnedXp,
          streakDays: streakUpdate.streakDays,
          lastActivityDate: streakUpdate.lastActivityDate,
          activeDates: streakUpdate.activeDates,
          frozenDates: streakUpdate.frozenDates,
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
        streakDays: celebratedStreak,
        earnedXp,
        reason: `Lektion „${lesson.title}“ abgeschlossen`,
      })

      return { earnedXp, newlyAddedCards }
    },
    [],
  )

  const toggleBookNodeMastered = useCallback((bookId: string, nodeId: string) => {
    let didCelebrate = false
    let celebratedStreak = 1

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
        ? applyUnifiedActivity({
            streakDays: prev.streakDays,
            lastActivityDate: prev.lastActivityDate,
            activeDates: prev.activeDates ?? [],
            frozenDates: prev.frozenDates ?? [],
            streakFreezesRemaining:
              prev.streakFreezesRemaining ?? DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
            lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
            streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
          })
        : null

      if (streakUpdate?.increased) {
        didCelebrate = true
        celebratedStreak = streakUpdate.streakDays
      }

      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: !exists ? prev.xp + 25 : prev.xp,
        streakDays: streakUpdate ? streakUpdate.streakDays : prev.streakDays,
        lastActivityDate: streakUpdate ? streakUpdate.lastActivityDate : prev.lastActivityDate,
        activeDates: streakUpdate ? streakUpdate.activeDates : prev.activeDates,
        frozenDates: streakUpdate ? streakUpdate.frozenDates : prev.frozenDates,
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
        streakDays: celebratedStreak,
        earnedXp: 25,
        reason: 'Buch-Baustein verinnerlicht · Lernserie gesichert!',
      })
    }
  }, [])

  const setBookReadingStatus = useCallback((bookId: string, status: BookReadingStatus) => {
    setState((prev) => {
      const current = prev.bookProgress?.[bookId] ?? {
        bookId,
        masteredNodeIds: [],
      }
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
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
      const streakUpdate = applyUnifiedActivity({
        streakDays: prev.streakDays,
        lastActivityDate: prev.lastActivityDate,
        activeDates: prev.activeDates ?? [],
        frozenDates: prev.frozenDates ?? [],
        streakFreezesRemaining:
          prev.streakFreezesRemaining ?? DEFAULT_STREAK_SETTINGS.weeklyFreezesMax,
        lastFreezeRefillDate: prev.lastFreezeRefillDate ?? null,
        streakSettings: prev.streakSettings ?? DEFAULT_STREAK_SETTINGS,
      })
      const xpBonus = quality >= 4 ? 20 : quality === 3 ? 12 : 5
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        xp: prev.xp + xpBonus,
        streakDays: streakUpdate.streakDays,
        lastActivityDate: streakUpdate.lastActivityDate,
        activeDates: streakUpdate.activeDates,
        frozenDates: streakUpdate.frozenDates,
        streakFreezesRemaining: streakUpdate.streakFreezesRemaining,
        lastFreezeRefillDate: streakUpdate.lastFreezeRefillDate,
        reviewCards: {
          ...prev.reviewCards,
          [cardId]: calculateNextReview(existing, quality),
        },
      }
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

  const value = useMemo<YunoStoreContextValue>(
    () => ({
      state,
      dueCards,
      allReviewCards,
      streakSettings,
      freezesRemaining,
      isDesktopApp,
      desktopDataPath,
      cloudConfig,
      cloudStatus,
      cloudError,
      connectCloudSync,
      syncNow,
      disconnectCloudSync,
      celebration,
      dismissCelebration,
      triggerStreakPreview,
      updateStreakSettings,
      updateScreenProgress,
      completeLessonWithQuizzes,
      toggleBookNodeMastered,
      setBookReadingStatus,
      enrollBookQuizzes,
      recordReviewAttempt,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    }),
    [
      state,
      dueCards,
      allReviewCards,
      streakSettings,
      freezesRemaining,
      isDesktopApp,
      desktopDataPath,
      cloudConfig,
      cloudStatus,
      cloudError,
      connectCloudSync,
      syncNow,
      disconnectCloudSync,
      celebration,
      dismissCelebration,
      triggerStreakPreview,
      updateStreakSettings,
      updateScreenProgress,
      completeLessonWithQuizzes,
      toggleBookNodeMastered,
      setBookReadingStatus,
      enrollBookQuizzes,
      recordReviewAttempt,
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
