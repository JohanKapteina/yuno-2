import type { QuizCard, ReviewCardState } from '../types/yuno'
import { isCardDue } from './sm2'

export const LESSON_QUIZ_ROUND_SIZE = 5

function randomFloat(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0] / 4294967296
  }
  return Math.random()
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(randomFloat() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

/**
 * Draws a fresh, format-diverse 5-question round from a lesson's deep question pool:
 * - Prioritizes unseen questions & due/weak SM-2 cards so every repeat run tests NEW facts.
 * - Avoids repeating questions from `excludeIds` (previous round).
 * - Mixes distinct quiz formats (e.g. Map/Hotspot + Multiple Choice + Lückentext + Fakt/Mythos + Connect/Slider).
 */
export function pickLessonQuizRound(
  pool: QuizCard[],
  reviewCards: Record<string, ReviewCardState>,
  roundSize = LESSON_QUIZ_ROUND_SIZE,
  excludeIds: string[] = [],
  now = new Date(),
): QuizCard[] {
  if (pool.length <= roundSize) {
    return shuffle(pool)
  }

  const excluded = new Set(excludeIds)

  const scored = pool.map((card) => {
    const state = reviewCards[card.id]
    const totalReviews = state?.totalReviews ?? 0
    const due = state ? isCardDue(state, now) : true
    const accuracy = totalReviews > 0 ? (state.correctReviews ?? 0) / totalReviews : 0

    let score = 0
    // Strongly prefer cards not seen in the immediately previous round
    if (excluded.has(card.id)) {
      score -= 120
    }
    // Highest discovery priority for untouched facts from the deep pool
    if (totalReviews === 0) {
      score += 55
    } else {
      if (due) score += 36
      if (accuracy < 0.7) score += 22
      // Gentle decay for heavily-reviewed cards so every fact gets airtime
      score -= Math.min(28, totalReviews * 5)
    }

    // Random jitter keeps every round genuinely unpredictable
    score += randomFloat() * 34

    return { card, score }
  })

  scored.sort((a, b) => b.score - a.score)

  const picked: QuizCard[] = []
  const usedIds = new Set<string>()
  const typeCounts = new Map<QuizCard['type'], number>()

  // Pass 1: maximize format variety (at most 1 per quiz type)
  for (const item of scored) {
    if (picked.length >= roundSize) break
    const countOfType = typeCounts.get(item.card.type) ?? 0
    if (countOfType === 0) {
      picked.push(item.card)
      usedIds.add(item.card.id)
      typeCounts.set(item.card.type, 1)
    }
  }

  // Pass 2: allow at most 2 of the same quiz type if pool has fewer than `roundSize` distinct types
  for (const item of scored) {
    if (picked.length >= roundSize) break
    if (usedIds.has(item.card.id)) continue
    const countOfType = typeCounts.get(item.card.type) ?? 0
    if (countOfType < 2) {
      picked.push(item.card)
      usedIds.add(item.card.id)
      typeCounts.set(item.card.type, countOfType + 1)
    }
  }

  // Pass 3: fill remaining slots if needed
  for (const item of scored) {
    if (picked.length >= roundSize) break
    if (usedIds.has(item.card.id)) continue
    picked.push(item.card)
    usedIds.add(item.card.id)
  }

  return shuffle(picked)
}

export function getLessonPoolStats(
  pool: QuizCard[],
  reviewCards: Record<string, ReviewCardState>,
): { totalPool: number; discoveredCount: number; masteredCount: number } {
  let discoveredCount = 0
  let masteredCount = 0
  for (const q of pool) {
    const state = reviewCards[q.id]
    if (state && state.totalReviews > 0) {
      discoveredCount += 1
      if (state.box >= 3) masteredCount += 1
    }
  }
  return {
    totalPool: pool.length,
    discoveredCount,
    masteredCount,
  }
}
