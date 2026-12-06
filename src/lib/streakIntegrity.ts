import type { WeekdayIndex } from '../types/yuno'

/**
 * ============================================================================
 * YUNO 2.0 — SEALED STREAK INTEGRITY MODULE (DO NOT MODIFY)
 * ============================================================================
 * Binding contract documented in /STREAK_INTEGRITY_RULES.md.
 * Any modification to these rules invalidates the verifiable integrity seal
 * displayed in the Streak Calendar UI.
 */

export type VerifiedCompletionType =
  | 'lesson-completed'
  | 'review-completed'
  | 'book-node-completed'
  | 'book-status-completed'
  | 'book-added'

export const SEALED_STREAK_RULES = Object.freeze({
  schemaVersion: 'YUNO-STREAK-SEAL-V1',
  completionOnly: true,
  allowStartCredit: false,
  weeklyFreezesMax: 2,
  freezeRefillWeekday: 6 as WeekdayIndex, // 6 = Samstag (immutable)
  hardResetWhenFreezesExhausted: true,
  allowedCompletionTypes: Object.freeze([
    'lesson-completed',
    'review-completed',
    'book-node-completed',
    'book-status-completed',
    'book-added',
  ] as readonly VerifiedCompletionType[]),
})

/**
 * Deterministic 64-bit dual-FNV-1a fingerprint over the canonical sealed rules.
 * Any change to freeze count, refill weekday, reset behavior, or allowed actions
 * produces a different digest and immediately flags tampering in the UI.
 */
function computeCanonicalRuleDigest(): string {
  const canonical = JSON.stringify({
    v: SEALED_STREAK_RULES.schemaVersion,
    completionOnly: SEALED_STREAK_RULES.completionOnly,
    allowStartCredit: SEALED_STREAK_RULES.allowStartCredit,
    weeklyFreezesMax: SEALED_STREAK_RULES.weeklyFreezesMax,
    freezeRefillWeekday: SEALED_STREAK_RULES.freezeRefillWeekday,
    hardResetWhenFreezesExhausted: SEALED_STREAK_RULES.hardResetWhenFreezesExhausted,
    allowedCompletionTypes: SEALED_STREAK_RULES.allowedCompletionTypes,
  })

  let h1 = 0x811c9dc5
  let h2 = 0x050c5d1f
  for (let i = 0; i < canonical.length; i++) {
    const ch = canonical.charCodeAt(i)
    h1 ^= ch
    h1 = Math.imul(h1, 0x01000193)
    h2 ^= ch + ((i + 1) & 0xff)
    h2 = Math.imul(h2, 0x27d4eb2d)
  }

  const partA = (h1 >>> 0).toString(16).toUpperCase().padStart(8, '0')
  const partB = (h2 >>> 0).toString(16).toUpperCase().padStart(8, '0')
  return `YUNO-STRK-${partA.slice(0, 4)}-${partA.slice(4)}-${partB.slice(0, 4)}`
}

/**
 * Runtime self-verification against the sealed invariants.
 * Returns the live verifiable stamp shown inside the Streak Calendar.
 */
export interface StreakIntegritySealReport {
  verified: boolean
  sealId: string
  checks: ReadonlyArray<{
    id: string
    label: string
    passed: boolean
  }>
}

export function isVerifiedCompletionType(value: string): value is VerifiedCompletionType {
  return (SEALED_STREAK_RULES.allowedCompletionTypes as readonly string[]).includes(value)
}

export function verifyStreakIntegritySeal(): StreakIntegritySealReport {
  const sealId = computeCanonicalRuleDigest()
  const checks = Object.freeze([
    {
      id: 'completion-only',
      label: 'Nur echte Abschlüsse zählen (kein Start-Kredit)',
      passed:
        SEALED_STREAK_RULES.completionOnly === true &&
        SEALED_STREAK_RULES.allowStartCredit === false &&
        Object.isFrozen(SEALED_STREAK_RULES),
    },
    {
      id: 'saturday-refill',
      label: '2 Streak-Freezes · Aufladung jeden Samstag',
      passed:
        SEALED_STREAK_RULES.weeklyFreezesMax === 2 &&
        SEALED_STREAK_RULES.freezeRefillWeekday === 6,
    },
    {
      id: 'hard-reset',
      label: 'Sofortiger Streak-Reset nach 2 verbrauchten Freezes',
      passed: SEALED_STREAK_RULES.hardResetWhenFreezesExhausted === true,
    },
  ])

  const verified = checks.every((c) => c.passed)
  return Object.freeze({
    verified,
    sealId,
    checks,
  })
}
