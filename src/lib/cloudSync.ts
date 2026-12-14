import { DEFAULT_STREAK_SETTINGS, reconcileStreakWithFreezes } from './streak'
import type {
  BookProgress,
  DailyActivityEntry,
  LessonProgress,
  ReviewCardState,
  YunoPersistedState,
} from '../types/yuno'

export const VERCEL_APP_URL = 'https://yuno-2.vercel.app'

export type CloudSyncStatus = 'syncing' | 'synced' | 'offline' | 'error'

function getSyncApiUrl(): string {
  if (
    typeof window !== 'undefined' &&
    window.location.hostname === 'yuno-2.vercel.app'
  ) {
    return '/api/sync'
  }
  return `${VERCEL_APP_URL}/api/sync`
}

export async function pullVercelCloudState(): Promise<{
  ok: boolean
  remoteState?: Partial<YunoPersistedState> | null
  syncedAt?: string
  error?: string
}> {
  try {
    const res = await fetch(getSyncApiUrl(), {
      method: 'GET',
      cache: 'no-store',
    })
    if (!res.ok) {
      return { ok: false, error: `Sync-Abruf fehlgeschlagen (${res.status})` }
    }
    const data = (await res.json()) as {
      ok?: boolean
      state?: Partial<YunoPersistedState> | null
      syncedAt?: string
      error?: string
    }
    if (!data.ok) {
      return { ok: false, error: data.error ?? 'Sync fehlgeschlagen' }
    }
    // Empty initial gist `{}` has no `xp` field -> treat as empty remote
    const validRemote =
      data.state && typeof data.state === 'object' && typeof data.state.xp === 'number'
        ? data.state
        : null
    return { ok: true, remoteState: validRemote, syncedAt: data.syncedAt }
  } catch {
    return { ok: false, error: 'Offline' }
  }
}

export async function pushVercelCloudState(state: YunoPersistedState): Promise<{
  ok: boolean
  syncedAt?: string
  error?: string
}> {
  try {
    const res = await fetch(getSyncApiUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state }),
    })
    if (!res.ok) {
      return { ok: false, error: `Sync-Upload fehlgeschlagen (${res.status})` }
    }
    const data = (await res.json()) as { ok?: boolean; syncedAt?: string; error?: string }
    if (!data.ok) {
      return { ok: false, error: data.error ?? 'Upload fehlgeschlagen' }
    }
    return { ok: true, syncedAt: data.syncedAt ?? new Date().toISOString() }
  } catch {
    return { ok: false, error: 'Offline' }
  }
}

/**
 * Conflict-free merge between local and remote device states so learning on
 * Mac, iPhone, and iPad never overwrites progress from another device.
 */
export function mergeYunoStates(
  local: YunoPersistedState,
  remote: YunoPersistedState,
): YunoPersistedState {
  const localTime = local.updatedAt ? new Date(local.updatedAt).getTime() : 0
  const remoteTime = remote.updatedAt ? new Date(remote.updatedAt).getTime() : 0
  const preferRemote = remoteTime > localTime

  const activeSet = new Set([...(local.activeDates ?? []), ...(remote.activeDates ?? [])])
  const frozenSet = new Set([...(local.frozenDates ?? []), ...(remote.frozenDates ?? [])])
  for (const a of activeSet) frozenSet.delete(a)

  const activeDates = Array.from(activeSet).sort()
  const frozenDates = Array.from(frozenSet).sort()
  const streakResetDates = Array.from(
    new Set([...(local.streakResetDates ?? []), ...(remote.streakResetDates ?? [])]),
  ).sort()
  const knownBookIds = Array.from(
    new Set([...(local.knownBookIds ?? []), ...(remote.knownBookIds ?? [])]),
  )

  // Merge per-day activity logs conflict-free (deduplicated by entry id)
  const activityLog: Record<string, DailyActivityEntry[]> = {}
  const allLogDates = new Set([
    ...Object.keys(local.activityLog ?? {}),
    ...Object.keys(remote.activityLog ?? {}),
  ])
  for (const dateKey of allLogDates) {
    const byId = new Map<string, DailyActivityEntry>()
    for (const entry of local.activityLog?.[dateKey] ?? []) {
      byId.set(entry.id, entry)
    }
    for (const entry of remote.activityLog?.[dateKey] ?? []) {
      if (!byId.has(entry.id)) byId.set(entry.id, entry)
    }
    activityLog[dateKey] = Array.from(byId.values()).sort((a, b) =>
      a.timestamp.localeCompare(b.timestamp),
    )
  }

  // Merge lesson progress
  const lessonProgress: Record<string, LessonProgress> = { ...local.lessonProgress }
  for (const [id, r] of Object.entries(remote.lessonProgress ?? {})) {
    const l = lessonProgress[id]
    if (!l) {
      lessonProgress[id] = r
    } else {
      lessonProgress[id] = {
        lessonId: id,
        currentScreenIndex: Math.max(l.currentScreenIndex, r.currentScreenIndex),
        completed: l.completed || r.completed,
        completedAt:
          l.completedAt && r.completedAt
            ? l.completedAt > r.completedAt
              ? l.completedAt
              : r.completedAt
            : l.completedAt ?? r.completedAt,
        bestQuizScore:
          l.bestQuizScore !== undefined || r.bestQuizScore !== undefined
            ? Math.max(l.bestQuizScore ?? 0, r.bestQuizScore ?? 0)
            : undefined,
      }
    }
  }

  // Merge book progress
  const bookProgress: Record<string, BookProgress> = { ...(local.bookProgress ?? {}) }
  for (const [id, r] of Object.entries(remote.bookProgress ?? {})) {
    const l = bookProgress[id]
    if (!l) {
      bookProgress[id] = r
    } else {
      const mergedNodes = Array.from(new Set([...l.masteredNodeIds, ...r.masteredNodeIds]))
      const rNewer = (r.lastOpenedAt ?? '') > (l.lastOpenedAt ?? '')
      bookProgress[id] = {
        bookId: id,
        status: rNewer ? (r.status ?? l.status) : (l.status ?? r.status),
        masteredNodeIds: mergedNodes,
        lastOpenedAt: rNewer ? r.lastOpenedAt : l.lastOpenedAt,
      }
    }
  }

  // Merge review cards (keep card with more reviews or newer review date)
  const reviewCards: Record<string, ReviewCardState> = { ...local.reviewCards }
  for (const [id, r] of Object.entries(remote.reviewCards ?? {})) {
    const l = reviewCards[id]
    if (!l) {
      reviewCards[id] = r
    } else if (
      r.totalReviews > l.totalReviews ||
      (r.totalReviews === l.totalReviews && (r.lastReviewedAt ?? '') > (l.lastReviewedAt ?? ''))
    ) {
      reviewCards[id] = r
    }
  }

  const streakSettings = preferRemote
    ? (remote.streakSettings ?? local.streakSettings ?? DEFAULT_STREAK_SETTINGS)
    : (local.streakSettings ?? remote.streakSettings ?? DEFAULT_STREAK_SETTINGS)

  const latestActivity =
    activeDates.length > 0
      ? activeDates[activeDates.length - 1]
      : preferRemote
        ? remote.lastActivityDate
        : local.lastActivityDate

  const localRefill = local.lastFreezeRefillDate ?? ''
  const remoteRefill = remote.lastFreezeRefillDate ?? ''
  const localFreezes = local.streakFreezesRemaining ?? streakSettings.weeklyFreezesMax
  const remoteFreezes = remote.streakFreezesRemaining ?? streakSettings.weeklyFreezesMax

  // Never let a stale device restore freezes already spent in the same week,
  // and never let a stale device revive a streak that already hit a reset date.
  let mergedFreezes: number
  let mergedRefill: string | null
  if (localRefill === remoteRefill) {
    mergedFreezes = Math.min(localFreezes, remoteFreezes)
    mergedRefill = local.lastFreezeRefillDate ?? remote.lastFreezeRefillDate ?? null
  } else if (remoteRefill > localRefill) {
    mergedFreezes = remoteFreezes
    mergedRefill = remote.lastFreezeRefillDate ?? null
  } else {
    mergedFreezes = localFreezes
    mergedRefill = local.lastFreezeRefillDate ?? null
  }

  const hasResetAfterLastActivity = Boolean(
    latestActivity && streakResetDates.some((r) => r > latestActivity),
  )

  const reconciled = reconcileStreakWithFreezes({
    streakDays: hasResetAfterLastActivity ? 0 : Math.max(local.streakDays, remote.streakDays),
    lastActivityDate: latestActivity,
    activeDates,
    frozenDates,
    streakResetDates,
    streakFreezesRemaining: mergedFreezes,
    lastFreezeRefillDate: mergedRefill,
    streakSettings,
  })

  return {
    version: 4,
    updatedAt: new Date(Math.max(localTime, remoteTime, Date.now())).toISOString(),
    xp: Math.max(local.xp, remote.xp),
    streakDays: reconciled.streakDays,
    lastActivityDate: reconciled.lastActivityDate,
    activeDates: reconciled.activeDates,
    frozenDates: reconciled.frozenDates,
    streakResetDates: reconciled.streakResetDates,
    activityLog,
    knownBookIds,
    streakFreezesRemaining: reconciled.streakFreezesRemaining,
    lastFreezeRefillDate: reconciled.lastFreezeRefillDate,
    streakSettings: reconciled.streakSettings,
    lessonProgress,
    bookProgress,
    reviewCards,
  }
}
