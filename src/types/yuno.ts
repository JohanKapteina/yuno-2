import type { ComponentType } from 'react'

/**
 * Dynamic category identifier (open string so future categories like
 * Psychologie, Recht, Medizin, Astronomie etc. can be added without breaking types).
 */
export type CategoryId = string

export interface CategoryDefinition {
  id: CategoryId
  name: string
  shortDescription: string
  accent: string
  accentSoft: string
  iconName:
    | 'Landmark'
    | 'Scale'
    | 'TrendingUp'
    | 'Palette'
    | 'Music'
    | 'Brain'
    | 'Cpu'
    | 'Leaf'
    | 'Flame'
    | 'Atom'
    | 'BookOpen'
    | 'Compass'
    | 'ScrollText'
    | 'Sparkles'
}

export interface QuizResult {
  correct: boolean
  /** 0..1 normalized precision score */
  score: number
  /** Short feedback text */
  summary?: string
}

export interface BaseQuizCard {
  id: string
  /** For lessons: lesson.id; for books: book.id */
  lessonId: string
  categoryId: CategoryId
  sourceType?: 'lesson' | 'book'
  bookId?: string
  chapterId?: string
  systemId?: string
  prompt: string
  hint?: string
  explanation: string
}

export interface MapPinQuizCard extends BaseQuizCard {
  type: 'map-pin'
  target: {
    label: string
    lon: number
    lat: number
  }
  toleranceKm: number
  mapView: {
    center: [number, number]
    scale: number
  }
  contextPins?: Array<{
    label: string
    lon: number
    lat: number
    muted?: boolean
  }>
}

export interface TimelineSortQuizCard extends BaseQuizCard {
  type: 'timeline-sort'
  items: Array<{
    id: string
    label: string
    sublabel?: string
    /** Hidden until after confirmation (e.g. exact year "1769" or size "150 cm") */
    revealLabel?: string
    /** Canonical 0-based chronological order */
    order: number
  }>
}

export interface ImageHotspotQuizCard extends BaseQuizCard {
  type: 'image-hotspot'
  image: {
    wikiTitle?: string
    wikiLang?: 'de' | 'en'
    src?: string
    alt: string
    credit: string
    sourceUrl?: string
  }
  /** Target coordinates in percent (0-100) relative to the rendered image */
  target: {
    x: number
    y: number
    radiusPct: number
    label: string
  }
}

export interface AudioMatchQuizCard extends BaseQuizCard {
  type: 'audio-match'
  audio:
    | {
        mode: 'tone'
        label: string
        notes: Array<{ pitch: string; duration: string; timeOffset: number }>
        bpm?: number
      }
    | {
        mode: 'youtube'
        videoId: string
        start: number
        end: number
        title: string
      }
  options: Array<{
    id: string
    label: string
    description?: string
  }>
  correctOptionId: string
}

export interface SliderEstimateQuizCard extends BaseQuizCard {
  type: 'slider-estimate'
  min: number
  max: number
  step: number
  unit: string
  prefix?: string
  suffix?: string
  targetValue: number
  tolerance: number
  /** Optional formatting helper for historical years like "216 v. Chr." */
  formatAsBCE?: boolean
}

export interface VisualConnectQuizCard extends BaseQuizCard {
  type: 'visual-connect'
  leftColumnTitle: string
  rightColumnTitle: string
  pairs: Array<{
    id: string
    left: string
    leftSub?: string
    right: string
    rightSub?: string
  }>
}

export interface ActiveRecallQuizCard extends BaseQuizCard {
  type: 'active-recall'
  /** Optional concrete situation or transfer scenario */
  scenario?: string
  /** Crisp core answer shown when flipped/revealed */
  answerSummary: string
  /** Checklist of key concepts the user should have recalled */
  keyPoints: string[]
  /** Optional concrete praxis transfer */
  applicationTip?: string
}

export interface MultipleChoiceQuizCard extends BaseQuizCard {
  type: 'multiple-choice'
  /** Optional visual or quote context above the options */
  contextLabel?: string
  contextQuote?: string
  options: Array<{
    id: string
    label: string
    sublabel?: string
  }>
  correctOptionId: string
}

export interface FillBlankQuizCard extends BaseQuizCard {
  type: 'fill-blank'
  /** Sentence part before the blank */
  sentenceBefore: string
  /** Sentence part after the blank */
  sentenceAfter: string
  /** Canonical answer shown on reveal */
  canonicalAnswer: string
  /** Accepted answer variants (case-insensitive & typo-tolerant) */
  acceptedAnswers: string[]
  /** Optional word bank chips (shuffled) for optional hint support */
  wordBank?: string[]
  placeholder?: string
}

export interface TrueFalseQuizCard extends BaseQuizCard {
  type: 'true-false'
  /** Crisp statement to judge as Fakt or Mythos */
  statement: string
  /** Whether the statement is factually true */
  isTrue: boolean
  contextBadge?: string
}

export type QuizCard =
  | MapPinQuizCard
  | TimelineSortQuizCard
  | ImageHotspotQuizCard
  | AudioMatchQuizCard
  | SliderEstimateQuizCard
  | VisualConnectQuizCard
  | ActiveRecallQuizCard
  | MultipleChoiceQuizCard
  | FillBlankQuizCard
  | TrueFalseQuizCard

export interface LessonScreenMeta {
  id: string
  title: string
  subtitle: string
  badge?: string
  component: ComponentType
}

export interface LessonDefinition {
  id: string
  slug: string
  categoryId: CategoryId
  title: string
  subtitle: string
  eraOrContext: string
  estimatedMinutes: number
  difficulty: 'Einstieg' | 'Vertiefung' | 'Meisterklasse'
  xpReward: number
  heroMedia: {
    wikiTitle?: string
    wikiLang?: 'de' | 'en'
    src?: string
    alt: string
    credit: string
    sourceUrl?: string
  }
  keyTakeaways: string[]
  screens: LessonScreenMeta[]
  quizzes: QuizCard[]
}

/* ===========================
 * Bibliothek / Bücherwand
 * =========================== */

export type BookReadingStatus = 'reading' | 'completed'

export interface BookHighlight {
  quote: string
  pageOrContext?: string
  note?: string
}

export interface BookDeepDiveContent {
  visualization?: ComponentType
  visualizationTitle?: string
  visualizationHint?: string
  /** Optional additional interactive visualizations when a chapter feeds into multiple systems */
  extraVisualizations?: Array<{
    title: string
    hint?: string
    component: ComponentType
  }>
  practicalApplication: {
    title: string
    steps: string[]
  }
  highlights: BookHighlight[]
  quizIds: string[]
}

export interface BookChapter {
  id: string
  number: number
  title: string
  subtitle: string
  oneLiner: string
  bullets: string[]
  relatedSystemIds: string[]
  deepDive: BookDeepDiveContent
}

export interface BookSystemCluster {
  id: string
  title: string
  badge: string
  tagline: string
  chapterNumbers: number[]
  /** Explicit per-chapter breakdown showing how e.g. Kap. 1 + Kap. 2 complement each other in this system */
  chapterContributions?: Array<{
    chapterNumber: number
    chapterTitle: string
    contribution: string
  }>
  oneLiner: string
  bullets: string[]
  deepDive: BookDeepDiveContent
}

export interface BookDefinition {
  id: string
  slug: string
  title: string
  subtitle: string
  author: string
  year: number
  source: 'Buch' | 'Blinkist' | 'Hörbuch' | 'Buch + Markierungen'
  status: BookReadingStatus
  categoryId: CategoryId
  topics: string[]
  accent: string
  accentSoft: string
  /** Local offline-safe cover path in /public/covers/<slug>.jpg (use relative ./covers/...) */
  coverPath: string
  coreThesis: string
  coreSystemsSummary: Array<{
    id: string
    title: string
    tagline: string
    badge: string
  }>
  chapters: BookChapter[]
  systems: BookSystemCluster[]
  quizzes: QuizCard[]
}

/** Spaced Repetition (SM-2 + Leitner Box) card state */
export interface ReviewCardState {
  cardId: string
  lessonId: string
  categoryId: CategoryId
  sourceType?: 'lesson' | 'book'
  bookId?: string
  chapterId?: string
  systemId?: string
  /** Leitner box 1..5 */
  box: number
  /** SM-2 ease factor (starts at 2.5, min 1.3) */
  easeFactor: number
  /** Interval in days */
  intervalDays: number
  /** Consecutive correct reviews */
  repetitions: number
  /** ISO date string when next review is due */
  dueDate: string
  lastReviewedAt?: string
  totalReviews: number
  correctReviews: number
}

export interface LessonProgress {
  lessonId: string
  currentScreenIndex: number
  completed: boolean
  completedAt?: string
  bestQuizScore?: number
}

export interface BookProgress {
  bookId: string
  status?: BookReadingStatus
  masteredNodeIds: string[]
  lastOpenedAt?: string
}

export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6

export type DailyActivityKind =
  | 'lesson-completed'
  | 'review-completed'
  | 'book-node-completed'
  | 'book-status-completed'
  | 'book-added'

export interface DailyActivityEntry {
  id: string
  timestamp: string
  kind: DailyActivityKind
  title: string
  detail?: string
  xp: number
}

export interface StreakSettings {
  /** 0 = Sonntag (default), 1 = Montag, ..., 6 = Samstag */
  weekStartDay: WeekdayIndex
  /** 6 = Samstag (sealed immutable rule) — day when 2 weekly streak freezes refill */
  freezeRefillDay: WeekdayIndex
  /** Sealed immutable rule: 2 freezes per week */
  weeklyFreezesMax: number
  /** Target cards per focused Daily Dose (default: 5) */
  dailyDoseTarget?: number
}

export interface YunoPersistedState {
  version: number
  updatedAt?: string
  xp: number
  streakDays: number
  lastActivityDate: string | null
  activeDates?: string[]
  frozenDates?: string[]
  /** Calendar date keys where streak reset to 0 after exhausting both freezes */
  streakResetDates?: string[]
  /** Per-day chronological log of every completed activity (key = YYYY-MM-DD) */
  activityLog?: Record<string, DailyActivityEntry[]>
  /** Book IDs already known on this account (so newly added books credit once) */
  knownBookIds?: string[]
  streakFreezesRemaining?: number
  lastFreezeRefillDate?: string | null
  streakSettings?: StreakSettings
  lessonProgress: Record<string, LessonProgress>
  bookProgress?: Record<string, BookProgress>
  reviewCards: Record<string, ReviewCardState>
}
