import { DEFAULT_STREAK_SETTINGS, reconcileStreakWithFreezes } from './streak'
import type { BookProgress, LessonProgress, ReviewCardState, YunoPersistedState } from '../types/yuno'

const CLOUD_CONFIG_KEY = 'yuno2_cloud_sync_v1'
const SYNC_FILENAME = 'yuno-2-sync.json'
const LIVE_WEB_BASE_URL = 'https://johankapteina.github.io/yuno-2/'

export interface CloudSyncConfig {
  token: string
  gistId: string
  lastSyncedAt?: string
}

export type CloudSyncStatus = 'disconnected' | 'syncing' | 'synced' | 'offline' | 'error'

export function loadCloudSyncConfig(): CloudSyncConfig | null {
  try {
    const raw = localStorage.getItem(CLOUD_CONFIG_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CloudSyncConfig>
    if (typeof parsed.token === 'string' && parsed.token.trim() && typeof parsed.gistId === 'string' && parsed.gistId.trim()) {
      return {
        token: parsed.token.trim(),
        gistId: parsed.gistId.trim(),
        lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : undefined,
      }
    }
    return null
  } catch {
    return null
  }
}

export function saveCloudSyncConfig(config: CloudSyncConfig | null): void {
  try {
    if (!config) {
      localStorage.removeItem(CLOUD_CONFIG_KEY)
    } else {
      localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(config))
    }
  } catch {
    // Ignore storage errors
  }
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4)
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function buildPairingUrl(config: CloudSyncConfig): string {
  const payload = toBase64Url(JSON.stringify({ t: config.token, g: config.gistId }))
  return `${LIVE_WEB_BASE_URL}#yuno-sync=${payload}`
}

/**
 * If the user opened Yuno 2.0 on iPhone/iPad by scanning the QR pairing link,
 * extract { token, gistId }, save locally, and immediately strip the hash from the URL bar.
 */
export function consumePairingHashFromUrl(): CloudSyncConfig | null {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash || ''
  if (!hash.startsWith('#yuno-sync=')) return null

  try {
    const encoded = hash.slice('#yuno-sync='.length)
    const decoded = JSON.parse(fromBase64Url(encoded)) as { t?: string; g?: string }
    // Always wipe the sensitive hash from the URL immediately
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    if (typeof decoded.t === 'string' && typeof decoded.g === 'string' && decoded.t && decoded.g) {
      const cfg: CloudSyncConfig = { token: decoded.t.trim(), gistId: decoded.g.trim() }
      saveCloudSyncConfig(cfg)
      return cfg
    }
  } catch {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  return null
}

function githubHeaders(token: string): HeadersInit {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  }
}

interface GistApiResponse {
  id: string
  files?: Record<string, { filename?: string; content?: string }>
}

/**
 * Connects using a personal GitHub token (only `gist` scope needed).
 * Automatically locates existing private `yuno-2-sync.json` gist or creates one.
 */
export async function connectWithGitHubToken(
  rawToken: string,
  initialState: YunoPersistedState,
): Promise<{
  ok: boolean
  config?: CloudSyncConfig
  remoteState?: Partial<YunoPersistedState> | null
  error?: string
}> {
  const token = rawToken.trim()
  if (!token) return { ok: false, error: 'Bitte gib deinen GitHub Sync-Token ein.' }

  try {
    // 1. Search existing gists for yuno-2-sync.json
    const listRes = await fetch('https://api.github.com/gists?per_page=100', {
      headers: githubHeaders(token),
      cache: 'no-store',
    })
    if (!listRes.ok) {
      if (listRes.status === 401 || listRes.status === 403) {
        return {
          ok: false,
          error: 'Token ungültig oder ohne „gist“-Berechtigung. Bitte prüfe den Token.',
        }
      }
      return { ok: false, error: `GitHub API Fehler (${listRes.status}).` }
    }

    const gists = (await listRes.json()) as GistApiResponse[]
    const existing = gists.find((g) => Boolean(g.files && g.files[SYNC_FILENAME]))

    if (existing) {
      const config: CloudSyncConfig = {
        token,
        gistId: existing.id,
        lastSyncedAt: new Date().toISOString(),
      }
      const pulled = await pullRemoteState(config)
      saveCloudSyncConfig(config)
      return { ok: true, config, remoteState: pulled.ok ? pulled.remoteState : null }
    }

    // 2. Otherwise create a new PRIVATE (secret) gist
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: githubHeaders(token),
      body: JSON.stringify({
        description: 'Yuno 2.0 Cloud Sync (Privat · Mac, iPhone & iPad)',
        public: false,
        files: {
          [SYNC_FILENAME]: {
            content: JSON.stringify(initialState, null, 2),
          },
        },
      }),
    })

    if (!createRes.ok) {
      return { ok: false, error: `Konnte privaten Sync-Speicher nicht anlegen (${createRes.status}).` }
    }

    const created = (await createRes.json()) as GistApiResponse
    const config: CloudSyncConfig = {
      token,
      gistId: created.id,
      lastSyncedAt: new Date().toISOString(),
    }
    saveCloudSyncConfig(config)
    return { ok: true, config, remoteState: null }
  } catch {
    return { ok: false, error: 'Keine Internetverbindung für Cloud-Sync.' }
  }
}

export async function pullRemoteState(
  config: CloudSyncConfig,
): Promise<{ ok: boolean; remoteState?: Partial<YunoPersistedState> | null; error?: string }> {
  try {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(config.gistId)}`, {
      headers: githubHeaders(config.token),
      cache: 'no-store',
    })
    if (!res.ok) {
      return { ok: false, error: `Sync-Abruf fehlgeschlagen (${res.status}).` }
    }
    const data = (await res.json()) as GistApiResponse
    const fileContent = data.files?.[SYNC_FILENAME]?.content
    if (!fileContent) return { ok: true, remoteState: null }
    return { ok: true, remoteState: JSON.parse(fileContent) as Partial<YunoPersistedState> }
  } catch {
    return { ok: false, error: 'Offline' }
  }
}

export async function pushRemoteState(
  config: CloudSyncConfig,
  state: YunoPersistedState,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(config.gistId)}`, {
      method: 'PATCH',
      headers: githubHeaders(config.token),
      body: JSON.stringify({
        files: {
          [SYNC_FILENAME]: {
            content: JSON.stringify(state, null, 2),
          },
        },
      }),
    })
    if (!res.ok) return { ok: false, error: `Sync-Upload fehlgeschlagen (${res.status}).` }
    saveCloudSyncConfig({ ...config, lastSyncedAt: new Date().toISOString() })
    return { ok: true }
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

  const activeDates = Array.from(activeSet).sort().slice(-45)
  const frozenDates = Array.from(frozenSet).sort().slice(-45)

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

  const reconciled = reconcileStreakWithFreezes({
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActivityDate: latestActivity,
    activeDates,
    frozenDates,
    streakFreezesRemaining: preferRemote
      ? (remote.streakFreezesRemaining ?? streakSettings.weeklyFreezesMax)
      : (local.streakFreezesRemaining ?? streakSettings.weeklyFreezesMax),
    lastFreezeRefillDate: preferRemote
      ? (remote.lastFreezeRefillDate ?? local.lastFreezeRefillDate ?? null)
      : (local.lastFreezeRefillDate ?? remote.lastFreezeRefillDate ?? null),
    streakSettings,
  })

  return {
    version: 3,
    updatedAt: new Date(Math.max(localTime, remoteTime, Date.now())).toISOString(),
    xp: Math.max(local.xp, remote.xp),
    streakDays: reconciled.streakDays,
    lastActivityDate: reconciled.lastActivityDate,
    activeDates: reconciled.activeDates,
    frozenDates: reconciled.frozenDates,
    streakFreezesRemaining: reconciled.streakFreezesRemaining,
    lastFreezeRefillDate: reconciled.lastFreezeRefillDate,
    streakSettings: reconciled.streakSettings,
    lessonProgress,
    bookProgress,
    reviewCards,
  }
}
