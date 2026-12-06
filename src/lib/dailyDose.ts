import { resolveQuizCardById } from './quizLookup'
import { isCardDue } from './sm2'
import { getLocalDateKey } from './streak'
import type { ReviewCardState } from '../types/yuno'

export interface FocusedDoseOption {
  sourceKey: string
  sourceType: 'lesson' | 'book'
  sourceId: string
  sourceTitle: string
  sourceBadge: string
  accent: string
  accentSoft: string
  /** Recommended card IDs capped to the optimal daily dose size */
  cardIds: string[]
  /** Total overdue/due cards currently in this source */
  totalDueInSource: number
  /** Estimated duration in minutes (~35s per card) */
  estimatedMinutes: number
  /** Priority score (higher = bigger retention gain per minute right now) */
  urgencyScore: number
  /** Human-readable reason why this block gives max retention for min effort */
  reason: string
}

export interface DailyDosePlan {
  targetSize: number
  reviewedToday: number
  remainingToday: number
  completedToday: boolean
  recommended: FocusedDoseOption | null
  alternatives: FocusedDoseOption[]
  totalDueCards: number
}

const MS_PER_DAY = 24 * 60 * 60 * 1000

/**
 * Computes how much memory retention we save per second spent on this card.
 * - Cards already seen before (`totalReviews > 0`) that just crossed their due date
 *   sit right on Ebbinghaus's optimal forgetting cliff -> HIGHEST ROI!
 * - Cards in Box 1 with misses need fast stabilization.
 * - Brand-new untouched cards (`totalReviews === 0`) get a gentle steady weight
 *   so you never get buried under 30 new cards at once.
 */
function scoreCardRetentionRoi(card: ReviewCardState, nowMs: number): number {
  const dueMs = new Date(card.dueDate).getTime()
  const overdueDays = Math.max(0, (nowMs - dueMs) / MS_PER_DAY)

  if (card.totalReviews > 0) {
    // Sweet-spot bonus: cards right near their forgetting threshold (0..3 days overdue)
    const cliffBonus = overdueDays <= 3 ? 45 : 35
    const boxBonus = card.box === 1 ? 28 : card.box === 2 ? 24 : card.box === 3 ? 18 : 12
    const overduePressure = Math.min(30, overdueDays * 4)
    return cliffBonus + boxBonus + overduePressure
  }

  // Never-reviewed card: still valuable, slightly lower than stabilizing already-learned cards
  return 26
}

/**
 * Builds a low-effort, maximum-retention Daily Dose plan:
 * - Always bundles cards from ONE single source (one specific Yuno Lesson OR one Book)
 *   so there is zero exhausting context-switching.
 * - Caps the dose to `targetSize` (default 5 cards, ~3 min) so it never feels stupid or tedious.
 * - Tracks how many cards you already reviewed today so once your Daily Dose is done, you're DONE.
 */
export function buildDailyDosePlan(
  allReviewCards: ReviewCardState[],
  targetSize = 5,
  now = new Date(),
): DailyDosePlan {
  const safeTarget = Math.max(3, Math.min(12, targetSize))
  const todayKey = getLocalDateKey(now)
  const nowMs = now.getTime()

  const reviewedToday = allReviewCards.filter(
    (c) => c.lastReviewedAt && getLocalDateKey(new Date(c.lastReviewedAt)) === todayKey,
  ).length

  const remainingToday = Math.max(0, safeTarget - reviewedToday)
  const completedToday = reviewedToday >= safeTarget

  const dueCards = allReviewCards.filter((c) => isCardDue(c, now))

  // Group due cards strictly by single source (either one lesson OR one book)
  const groups = new Map<
    string,
    {
      sourceType: 'lesson' | 'book'
      sourceId: string
      sourceTitle: string
      sourceBadge: string
      accent: string
      accentSoft: string
      cards: Array<{ card: ReviewCardState; roi: number }>
    }
  >()

  for (const card of dueCards) {
    const resolved = resolveQuizCardById(card.cardId)
    if (!resolved) continue

    const sourceId = resolved.sourceType === 'book' ? resolved.book.id : resolved.lesson.id
    const sourceKey = `${resolved.sourceType}:${sourceId}`
    const roi = scoreCardRetentionRoi(card, nowMs)

    const existing = groups.get(sourceKey)
    if (existing) {
      existing.cards.push({ card, roi })
    } else {
      groups.set(sourceKey, {
        sourceType: resolved.sourceType,
        sourceId,
        sourceTitle: resolved.sourceTitle,
        sourceBadge: resolved.sourceType === 'book' ? 'Buch' : 'Lektion',
        accent: resolved.sourceType === 'book' ? resolved.book.accent : '#0071E3',
        accentSoft: resolved.sourceType === 'book' ? resolved.book.accentSoft : '#E8F2FC',
        cards: [{ card, roi }],
      })
    }
  }

  // Size each single-source dose cleanly to remainingToday (or safeTarget if already done for optional bonus)
  const desiredBatchSize = completedToday ? safeTarget : Math.max(1, remainingToday)

  const options: FocusedDoseOption[] = []
  for (const [sourceKey, group] of groups.entries()) {
    // Sort cards inside this single source by highest retention ROI first,
    // then select a format-diverse focused mini-batch so every Daily Dose feels fresh!
    const sorted = [...group.cards].sort((a, b) => b.roi - a.roi)
    const picked: Array<{ card: ReviewCardState; roi: number }> = []
    const usedIds = new Set<string>()
    const typeCounts = new Map<string, number>()

    // Pass 1: prefer distinct quiz types first
    for (const item of sorted) {
      if (picked.length >= desiredBatchSize) break
      const resolved = resolveQuizCardById(item.card.cardId)
      const qType = resolved?.card.type ?? 'other'
      if ((typeCounts.get(qType) ?? 0) === 0) {
        picked.push(item)
        usedIds.add(item.card.cardId)
        typeCounts.set(qType, 1)
      }
    }
    // Pass 2: fill remaining slots up to desiredBatchSize by ROI
    for (const item of sorted) {
      if (picked.length >= desiredBatchSize) break
      if (usedIds.has(item.card.cardId)) continue
      picked.push(item)
      usedIds.add(item.card.cardId)
    }

    const learnedCount = picked.filter((p) => p.card.totalReviews > 0).length
    const avgRoi = picked.reduce((s, p) => s + p.roi, 0) / Math.max(1, picked.length)

    // Prefer sources where we can fill a clean, cohesive mini-session + high forgetting-cliff ROI
    const completenessBonus = Math.min(picked.length, safeTarget) * 2.5
    const urgencyScore = Number((avgRoi + completenessBonus).toFixed(1))

    let reason = 'Optimaler Fokus-Block: alle Karten zu einem Thema ohne Kontextwechsel.'
    if (learnedCount > 0) {
      reason = `${learnedCount} ${learnedCount === 1 ? 'Karte steht' : 'Karten stehen'} genau am optimalen Vergessens-Kipppunkt — 1 kurzer Durchlauf vervielfacht dein Intervall.`
    } else {
      reason = `Kompakter Einstiegs-Block (${picked.length} Karten) — sichert dir dieses Thema in ~${Math.max(1, Math.round(picked.length * 0.6))} Minuten.`
    }

    options.push({
      sourceKey,
      sourceType: group.sourceType,
      sourceId: group.sourceId,
      sourceTitle: group.sourceTitle,
      sourceBadge: group.sourceBadge,
      accent: group.accent,
      accentSoft: group.accentSoft,
      cardIds: picked.map((p) => p.card.cardId),
      totalDueInSource: group.cards.length,
      estimatedMinutes: Math.max(1, Math.round(picked.length * 0.6)),
      urgencyScore,
      reason,
    })
  }

  options.sort((a, b) => b.urgencyScore - a.urgencyScore)

  return {
    targetSize: safeTarget,
    reviewedToday,
    remainingToday,
    completedToday,
    recommended: options[0] ?? null,
    alternatives: options.slice(1),
    totalDueCards: dueCards.length,
  }
}
